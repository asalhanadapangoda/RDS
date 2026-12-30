# System Architecture — RDS Group Corporate Platform

## 1. Architectural Overview
The RDS Group platform uses a **pnpm + Turborepo pure-JavaScript (ES Modules)** monorepo composed of two deployable applications (`@rds/web` and `@rds/api`) and two internal shared packages (`@rds/shared` and `@rds/standards`).

- **`apps/web` (Unified Public Website + Integrated `/admin/*` CMS):**
  - Public routes (`/`, `/about/*`, `/expertise/*`, `/projects/*`, `/facilities/*`, `/quality-safety`, `/our-process`, `/our-group`, `/businesses/*`, `/businesses/avelora/*`, `/insights/*`, `/contact`, `/careers`, legal pages) are built with React 19, Vite 8, Tailwind CSS 4, GSAP + ScrollTrigger, and Framer Motion (`motion`).
  - Admin CMS routes (`/admin/*`) are strictly code-split via `React.lazy(() => import('./admin/AdminRoutes.jsx'))` and isolated into their own Rollup/Rolldown chunk (`admin-antd`), preventing Ant Design from loading on public pages.
- **`apps/api` (Modular Express 5 REST API):**
  - Structured by feature modules (`auth`, `companies`, `services`, `projects`, `facilities`, `media`, `enquiries`, `insights`, `team`, `testimonials`, `certifications`, `settings`, `users`, `auditLogs`), cleanly separating routing, validation, business logic, and Mongoose persistence.
- **`packages/shared` (`@rds/shared`):**
  - Single source of truth for Zod 4 validators, RBAC permissions (`ROLE_PERMISSIONS`), canonical project categories, upload rules, Cloudinary URL helpers, and Schema.org JSON-LD builders.
- **`packages/standards` (`@rds/standards`):**
  - Canonical dual-brand design tokens (`design-tokens.js` & `tokens.css`) and Ant Design admin theme mapping (`ADMIN_ANTD_THEME`).

## 2. Build-Time SEO Prerendering Pipeline
To guarantee search engine crawlers and AI search engines (SEO/GEO/AEO) receive complete HTML without relying on client-only JavaScript execution:
1. `vite build` builds the optimized client bundle and splits `react-vendor`, `motion-vendor`, and lazy `admin-antd` chunks.
2. `apps/web/scripts/prerender.js` compiles `src/entry-server.jsx` via Vite SSR, renders every static public route plus dynamic `/projects/:slug`, `/expertise/:slug`, `/businesses/:slug`, and `/insights/:slug` routes via `renderToString` + `StaticRouter` + `HeadCollectorContext`, and writes static `index.html` files with unique `<title>`, `<meta>`, canonical URLs, Open Graph/Twitter cards, and Schema.org JSON-LD.
3. The script automatically emits `dist/sitemap.xml` and `dist/robots.txt` (blocking `/admin` and `/api/`).
4. In the browser, `src/main.jsx` hydrates prerendered markup (`hydrateRoot`) and TanStack Query refreshes live CMS updates seamlessly from `/api/v1/*`.

## 3. Dual-Brand Theming Architecture
`PublicLayout.jsx` inspects `location.pathname`:
- Standard routes set `data-brand="rds"` (Charcoal `#17191D`, Steel Blue `#253B55`, Gold `#D4AF37`, Off-White `#F4F3EF`).
- `/businesses/avelora*` routes switch automatically to `data-brand="avelora"` (Warm Cream `#F7F3EC`, Natural Walnut `#6E4F3A`, Deep Espresso `#261E19`, Brushed Brass `#B8924A`), keeping Avelora's interior studio visually distinct from industrial steel construction.
