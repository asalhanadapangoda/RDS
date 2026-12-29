# RDS Group of Companies — International Corporate Website, API & Custom CMS

Monorepo for **RDS Building Constructors (Pvt) Ltd** (**RDS Group of Companies**: *RDS Building Constructors*, *RDS Roofing*, *RDS Heavy Solutions*, and *Avelora Interior Solutions*).

## Architecture

- **`apps/web`** — Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4 ("Engineered Elegance" design system + Avelora warm editorial theme), 67 pre-rendered public & `/admin` CMS routes.
- **`apps/api`** — Node.js, Express 5, TypeScript, Mongoose 9 (23 collections + compound indexes), Argon2id + HttpOnly refresh-rotation auth, 6-role RBAC, Zod v4 validation, Helmet, Pino structured logging, Cloudinary signed uploads, Resend emails, OpenAPI docs.
- **`packages/shared-types`** — Shared domain enums, RBAC roles, statuses, and API response contracts.
- **`packages/validation`** — Shared Zod v4 validation schemas.
- **`data/` & `documents/`** — Verified company profile, contract statements, Avelora brochure, Google Drive media catalog, and Phase 01 content verification conflict register.
- **`docs/standards/` & `AGENTS.md`** — Mandatory architecture, SEO/GEO/AEO, performance, and OWASP Top 10 security rules.

## Quickstart

```bash
# 1. Install all workspace dependencies
pnpm install

# 2. Configure environment variables (copy .env.example -> .env / .env.local)
#    apps/api/.env
#    apps/web/.env.local

# 3. Seed MongoDB with verified RDS Group & Avelora records
pnpm --filter @rds/api seed

# 4. Run frontend (localhost:3000) and backend (localhost:4000) together
pnpm dev
```

## Verification Commands

```bash
pnpm typecheck   # Strict TypeScript check across all 4 packages
pnpm lint        # ESLint + eslint-plugin-security across all packages
pnpm test        # Vitest + Supertest security, RBAC & validation suites
pnpm build       # Production builds for @rds/api and @rds/web
```

See [docs/deployment-runbook.md](docs/deployment-runbook.md) for Vercel, Render/Railway, MongoDB Atlas, Cloudinary, and Cloudflare production deployment steps.
