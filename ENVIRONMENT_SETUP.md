# Local Environment Setup (Windows & Linux)

## Prerequisites
- **Node.js:** v20 LTS or v22 LTS (`node -v`)
- **pnpm:** v12.31.0 (`corepack enable && corepack prepare pnpm@12.31.0 --activate`)
- **MongoDB:** MongoDB Atlas free/dedicated cluster or local MongoDB 7+ Community Server
- **Git**

## Setup Steps (Linux / macOS)
```bash
git clone <repository-url> rds-group
cd rds-group
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
# Edit apps/api/.env with your MONGODB_URI (and optional Cloudinary / SMTP keys)
pnpm seed
pnpm dev
```

## Setup Steps (Windows PowerShell)
```powershell
git clone <repository-url> rds-group
Set-Location rds-group
pnpm install
Copy-Item apps/api/.env.example apps/api/.env
Copy-Item apps/web/.env.example apps/web/.env
# Edit apps/api/.env with your MONGODB_URI
pnpm seed
pnpm dev
```

## Local URLs
- **Public Website:** `http://localhost:5173`
- **Avelora Interior Solutions Studio:** `http://localhost:5173/businesses/avelora`
- **Integrated Admin CMS:** `http://localhost:5173/admin/login`
- **Backend REST API:** `http://localhost:4000/api/v1`
- **Interactive OpenAPI Docs:** `http://localhost:4000/api/docs`

## Useful Commands
- `pnpm lint` — ESLint across `@rds/api` and `@rds/web`
- `pnpm test` — Vitest unit, React Testing Library, Supertest API, and OWASP security suites
- `pnpm build` — Production build + SSG prerender of all 45+ public routes + `sitemap.xml` & `robots.txt`
- `pnpm format` — Prettier formatting across the monorepo
- `pnpm --filter @rds/api sync:media` — Sync verified Google Drive project photos/videos to Cloudinary
