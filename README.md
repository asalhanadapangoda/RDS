# RDS Group of Companies — Corporate Website & Integrated CMS Platform

Production-grade pure-JavaScript (ESM) MERN + Vite 8 SSG corporate digital ecosystem for **RDS Group of Companies** (`RDS Building Constructors (Pvt) Ltd`, `RDS Roofing`, `RDS Heavy Solutions`, and `Avelora Interior Solutions`).

## Highlights
- **Architectural Dual-Brand Frontend (`apps/web`):** React 19, Vite 8, Tailwind CSS 4, GSAP + ScrollTrigger, Framer Motion (`motion`), TanStack Query, React Hook Form + Zod, and automatic theme switching between **RDS Corporate** (`#17191D`, `#253B55`, `#A7ADB4`, `#D4AF37`, `#FFFFFF`, `#F4F3EF`) and **Avelora Interior Solutions** (`#F7F3EC`, `#6E4F3A`, `#261E19`, `#B8924A`).
- **Build-Time SEO Prerendering:** Vite SSR/SSG prerender pipeline (`apps/web/scripts/prerender.js`) rendering 45+ public routes into crawlable static HTML with unique `<title>`, meta descriptions, canonical URLs, Open Graph/Twitter cards, Schema.org JSON-LD (`Organization`, `CreativeWork`, `BreadcrumbList`, `FAQPage`), `sitemap.xml`, and `robots.txt`.
- **Integrated Lazy-Loaded Admin CMS (`/admin/*`):** Ant Design CMS isolated inside its own lazy chunk (`admin-antd`) so zero admin code impacts public visitor Core Web Vitals. Includes all 14 management modules with RBAC and Cloudinary signed uploads.
- **Hardened Express 5 + MongoDB API (`apps/api`):** 15 Mongoose collections, HTTP-only JWT access/refresh cookies with refresh token rotation & reuse detection, double-submit CSRF protection, Zod validation, NoSQL sanitization, magic-byte file signature checks, Nodemailer routing, OpenAPI docs (`/api/docs`), and immutable audit logs.
- **100% Pure JavaScript ES Modules** — zero TypeScript.

## Monorepo Structure
```text
rds-group/
├── apps/
│   ├── api/            # Express 5 + Mongoose 9 REST API (/api/v1/*)
│   └── web/            # React 19 + Vite 8 SSG Public Site + Lazy /admin/* Ant Design CMS
├── packages/
│   ├── shared/         # Shared Zod schemas, RBAC matrix, constants & SEO JSON-LD builders
│   └── standards/      # Dual-brand design tokens (JS & CSS) & Ant Design theme config
├── data/               # Verified corporate profile, Avelora profile & Drive media index
├── documents/          # Source profiles & content conflict register
└── docs/               # Design system specification & operations runbook
```

## Quick Start (Windows & Linux)
```bash
# 1. Install dependencies (Node.js 20/22 LTS + pnpm 12.31.0)
pnpm install

# 2. Configure environment variables
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# 3. Seed MongoDB with verified RDS Group & Avelora records
pnpm seed

# 4. Run API and Web in parallel via Turborepo
pnpm dev

# 5. Lint, test, and build (including SSG prerender)
pnpm lint
pnpm test
pnpm build
```

## Documentation Index
- [ARCHITECTURE.md](ARCHITECTURE.md) — System topology, SSG prerendering & module design
- [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) — All 15 Mongoose collections, relationships & indexes
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) — REST v1 endpoints, auth cookies & OpenAPI docs
- [SECURITY.md](SECURITY.md) — OWASP Top 10 controls, RBAC matrix & upload hardening
- [DEPLOYMENT.md](DEPLOYMENT.md) — Vercel/Cloudflare Pages, Render, MongoDB Atlas, rollback
- [ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md) — Detailed Windows & Linux local setup guide
- [TESTING.md](TESTING.md) — Vitest, Supertest, RTL, OWASP security & Playwright E2E guide
- [ADMIN_GUIDE.md](ADMIN_GUIDE.md) — Operational handbook for CMS editors & administrators
- [docs/design-system.md](docs/design-system.md) — Dual-brand design tokens & WCAG AA contrast specs
