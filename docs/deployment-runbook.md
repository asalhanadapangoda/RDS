# RDS Group — Production Deployment & Operations Runbook

## 1. Environments & Hosting Topology

| Component | Recommended Host | Root Directory | Build Command | Start Command |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend (`@rds/web`)** | Vercel | `apps/web` | `pnpm --filter @rds/web build` | `next start` (managed by Vercel) |
| **Backend API (`@rds/api`)** | Render / Railway | `apps/api` | `pnpm --filter @rds/api build` | `node dist/server.js` |
| **Database** | MongoDB Atlas | — | Automated daily snapshots | TLS + IP allowlist |
| **Media CDN** | Cloudinary (`soiigemz`) | — | Signed uploads under `rds-group/` | `f_auto,q_auto` AVIF/WebP |
| **DNS & Edge Security** | Cloudflare | — | Full (Strict) TLS + Turnstile | WAF + HSTS |

---

## 2. Required Environment Variables

### Backend (`apps/api`)
- `NODE_ENV=production`
- `PORT=4000`
- `CORS_ORIGIN=https://rdsgroup.lk,https://www.rdsgroup.lk`
- `MONGODB_URI=<rotated MongoDB Atlas SRV connection string>`
- `JWT_ACCESS_SECRET=<64+ hex char random secret>`
- `JWT_REFRESH_SECRET=<64+ hex char random secret>`
- `JWT_ACCESS_TTL=15m`
- `JWT_REFRESH_TTL=7d`
- `WEB_REVALIDATE_URL=https://rdsgroup.lk/api/revalidate`
- `WEB_REVALIDATE_SECRET=<shared random secret matching apps/web>`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `RESEND_API_KEY`, `INQUIRY_NOTIFICATION_EMAIL`, `AVELORA_NOTIFICATION_EMAIL`
- `TURNSTILE_SECRET_KEY`

### Frontend (`apps/web`)
- `NEXT_PUBLIC_SITE_URL=https://rdsgroup.lk`
- `NEXT_PUBLIC_API_URL=https://api.rdsgroup.lk/api/v1`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `NEXT_PUBLIC_GA_ID`
- `REVALIDATE_SECRET=<exact match with apps/api WEB_REVALIDATE_SECRET>`

---

## 3. Pre-Launch Security & Release Gate

1. **Rotate development credentials:** Rotate MongoDB Atlas password, Cloudinary API secret, and the seeded Super Admin password (`admin@rdsgroup.lk`) before going live.
2. **Restrict MongoDB Atlas Network Access** to your Render/Railway outbound IPs (never leave `0.0.0.0/0` open in production).
3. **Verify Health & Readiness:**
   - `GET https://api.rdsgroup.lk/health` -> `200 OK`
   - `GET https://api.rdsgroup.lk/ready` -> `200 OK` (`database: "connected"`)
4. **Verify SEO & Crawling:**
   - `GET https://rdsgroup.lk/robots.txt` blocks `/admin` and `/api/`
   - `GET https://rdsgroup.lk/sitemap.xml` lists canonical public URLs
   - Submit sitemap in Google Search Console & validate Schema.org JSON-LD.
5. **Verify Core Web Vitals:** Run Lighthouse on production URL (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`).
