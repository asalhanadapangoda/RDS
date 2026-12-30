# Production Deployment & Operations Guide

## 1. Hosting Architecture
| Component | Host | Config File | Build / Start |
| :--- | :--- | :--- | :--- |
| **Public Site + Lazy `/admin/*` CMS (`@rds/web`)** | Vercel or Cloudflare Pages | `apps/web/vercel.json` | Build: `pnpm --filter @rds/web build` · Output: `apps/web/dist` |
| **Backend REST API (`@rds/api`)** | Render | `render.yaml` | Start: `pnpm --filter @rds/api start` · Health: `/health` |
| **Database** | MongoDB Atlas | — | Automated daily continuous backups + TLS + outbound IP allowlist |
| **Media CDN** | Cloudinary | — | Signed uploads under `rds-group/`; `f_auto,q_auto` AVIF/WebP delivery |
| **DNS & Edge WAF** | Cloudflare | — | Full (Strict) TLS, HSTS, WAF rules |

## 2. Production Environment Variables
### Backend (`@rds/api` on Render)
Set all keys from [apps/api/.env.example](apps/api/.env.example):
- `NODE_ENV=production`, `PORT=4000`
- `CORS_ORIGIN=https://rdsgroup.lk,https://www.rdsgroup.lk`
- `COOKIE_SECURE=true`, `COOKIE_DOMAIN=.rdsgroup.lk`
- `MONGODB_URI=<rotated MongoDB Atlas SRV URI>`
- `JWT_ACCESS_SECRET` & `JWT_REFRESH_SECRET` (`openssl rand -hex 48` each)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `INQUIRY_NOTIFICATION_EMAIL`, `AVELORA_NOTIFICATION_EMAIL`

### Frontend (`@rds/web` on Vercel / Cloudflare Pages)
Set all keys from [apps/web/.env.example](apps/web/.env.example):
- `VITE_SITE_URL=https://rdsgroup.lk`
- `VITE_API_URL=https://api.rdsgroup.lk/api/v1`
- `VITE_CLOUDINARY_CLOUD_NAME=<cloud_name>`

## 3. Release Verification Checklist
1. `GET https://api.rdsgroup.lk/health` -> `200 OK`
2. `GET https://api.rdsgroup.lk/ready` -> `200 OK` (`database: "connected"`)
3. `GET https://rdsgroup.lk/robots.txt` blocks `/admin` and `/api/`
4. `GET https://rdsgroup.lk/sitemap.xml` returns canonical URLs for all public routes & case studies
5. Run initial seed once (`pnpm seed`), immediately log in to `/admin/login` and rotate the default Super Admin password via `/api/v1/auth/change-password`.
6. Sync Google Drive project images to Cloudinary (`pnpm --filter @rds/api sync:media`) and verify Lighthouse Core Web Vitals (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`).

## 4. Database Backups & Rollback Strategy
- **MongoDB Atlas:** Enable automated daily snapshots (7-day retention) + point-in-time recovery before major schema migrations.
- **Instant Rollback:** Both Vercel/Cloudflare Pages and Render preserve immutable previous deployments; revert to the prior green release in one click if `/ready` or post-deploy Playwright smoke checks fail.
