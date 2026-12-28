---
description: Mandatory engineering standards (Architecture, SEO/GEO/AEO, Performance, and OWASP Security) that every developer and AI agent MUST follow across the rds-group repository.
---

# Mandatory Engineering Rules & Developer Prompt (`rds-group`)

**EVERY developer and EVERY AI agent working in this repository MUST follow these rules on every feature, bug fix, refactor, and pull request.** Do not skip, weaken, or bypass any requirement without a documented exception approved by the accountable owner.

## Authoritative Standards Documents

Always consult the full standards and release checklists in `docs/standards/` before designing, implementing, or reviewing changes:

1. **Architecture, SEO, GEO & AEO:** `docs/standards/seo-and-mern-architecture.md`
2. **Performance & Speed:** `docs/standards/performance-standard.md`
3. **Security & OWASP Top 10:** `docs/standards/security-standard.md`

## Project Data Sources

- **RDS Company Profile & Contracts:** `data/rds-company-profile.json` and `documents/rds-company-profile.md` — Official RDS Building Constructors (Pvt) Ltd corporate profile, group divisions (Building Constructors, Roofing, Heavy Solutions), leadership, contact/registration details, workshop specs, services, 8-step delivery process, contract value statement (LKR 679M across 12 projects), individual ongoing project details, and portfolio highlights cross-linked to Drive project slugs.
- **Avlora Interior Solutions Profile:** `data/avlora-interior-solutions.json` and `documents/avlora-interior-solutions-profile.md` — Interior design division/brand profile (residential & commercial interior design, project analysis, custom furniture, 5 signature design styles, value propositions, and Werahera/Boralesgamuwa contact details).
- **RDS Projects (Google Drive Index):** `data/rds-projects-drive.json` and `documents/rds-projects-drive-catalog.md` — Complete catalog of Completed (8) and Ongoing (3) RDS projects with Google Drive folder IDs, file IDs, MIME types, sizes, and URLs. Download individual assets on demand with `gdrive readonly download <fileId> --out <path>` and optimize images (WebP/AVIF + descriptive SEO filenames) before use in `apps/web`.

---

## 1. Mandatory Development Workflow (Every Feature)

1. Clarify requirements, user roles, data sensitivity, and acceptance criteria.
2. Design API contracts, data model, access rules, and failure cases before coding.
3. Implement backend validation, authorization, business logic, and tests first.
4. Implement frontend states (loading, empty, error, success), responsive layout, and accessibility.
5. Verify security, performance, SEO/GEO/AEO (for public pages), and maintainability impact.
6. Run lint, build, unit, integration, and relevant E2E/accessibility/security checks.
7. Review logs, metrics, docs, and deployment configuration before release.

---

## 2. Architecture & Code Organization Rules

- Organize code by business feature/domain as the codebase grows (`apps/web` for React + Vite frontend, `apps/api` for Node.js + Express + MongoDB backend).
- Keep **routes, controllers, services, repositories, models, and validators** strictly separated:
  - Controllers handle HTTP concerns only.
  - Services contain business logic.
  - Repositories encapsulate data access.
- Use centralized error handling and a consistent API response format.
- Validate all inputs with explicit schemas (e.g., Zod) on the server; frontend validation is for UX only.
- Use environment variables for configuration; commit only `.env.example`, never real `.env` files or secrets.
- Include request/correlation IDs, structured logging, health/readiness endpoints, and graceful shutdown in backend services.
- Never store large media binaries directly in MongoDB documents; use object storage or a managed media service.

---

## 3. Mandatory Security Rules (OWASP Top 10 & MERN)

- **Zero trust for inputs:** Treat all client input, headers, cookies, params, query strings, uploads, URLs, and third-party responses as untrusted.
- **Server-side access control (A01):** Deny by default. Enforce authentication, RBAC/permissions, object ownership, and tenant boundaries on every protected server-side endpoint—never rely on hiding UI controls.
- **Cryptography & auth (A02, A07):** Use HTTPS/TLS, Argon2id (or properly configured bcrypt) for passwords, short-lived access tokens with rotated/revocable refresh tokens or `HttpOnly` + `Secure` + `SameSite` cookies (avoid `localStorage` for long-lived credentials), generic auth errors, and rate limiting on auth/sensitive endpoints.
- **Injection prevention (A03):** Validate `req.body`, `req.params`, and `req.query` with schemas. Never pass raw user objects into `$set`, `find`, `sort`, or aggregation stages; allowlist filterable/sortable fields. Avoid `dangerouslySetInnerHTML` (sanitize strictly if unavoidable).
- **Hardening (A05, A06, A09, A10):** Use Helmet, strict CORS (never `*` with credentials), request size limits, timeouts, and rate limits. Never leak stack traces, internal paths, or secrets in responses or logs. Block SSRF by allowlisting hosts and rejecting loopback/private/metadata IPs. Keep dependencies audited and pinned.
- **File uploads:** Allowlist extensions/types, verify actual file signatures, enforce size/count limits, generate server-side filenames, store outside web root, and authorize access separately.

---

## 4. Mandatory Performance & Speed Rules

- **Core Web Vitals targets (p75):** LCP <= 2.5s, INP <= 200ms, CLS <= 0.1.
- **Frontend (`apps/web`):**
  - Measure performance on production builds (`pnpm build`), never dev mode.
  - Split code by route/feature and lazy-load non-critical/below-the-fold components.
  - Reserve explicit `width`/`height` or aspect ratios for images/media to prevent CLS; use responsive `srcset`/`sizes` and AVIF/WebP where supported; prioritize the LCP image.
  - Avoid unnecessary re-renders, oversized global state, and unused dependencies; virtualize long lists; debounce search inputs and cancel stale requests; respect `prefers-reduced-motion`.
- **Backend & MongoDB (`apps/api`):**
  - Keep handlers non-blocking; move long-running work to background jobs/queues.
  - Paginate and bound all list endpoints; return only needed fields via Mongoose projections.
  - Design justified compound indexes for real query patterns and inspect with `explain("executionStats")`; avoid collection scans, N+1 queries, and unbounded arrays.
  - Never cache private user-specific data in shared caches; use explicit TTLs and `Cache-Control`/`ETag`/`Vary` headers.

---

## 5. Mandatory SEO, GEO & AEO Rules (Public / Indexable Pages)

- **Technical SEO:** Unique descriptive `<title>` and meta description per page, single clear `<h1>` with logical `<h2>`/`<h3>` hierarchy, clean stable URLs, valid canonical tags, `robots.txt`, canonical-only `sitemap.xml`, real crawlable `<a href>` links, and accurate HTTP status codes (200/301/308/404/410).
- **Rendering awareness:** Do not assume client-hydrated meta tags equal full server-rendered HTML; use SSR or pre-rendering for public content-heavy pages where crawlability and initial HTML matter.
- **Structured data (JSON-LD):** Include only accurate Schema.org markup matching visible page content; never invent ratings, reviews, prices, awards, or claims.
- **GEO & AEO:** Put clear, direct, factual answers near the top of pages, use descriptive headings/lists/tables, show transparent authorship/organization identity, and avoid thin or duplicated doorway pages.
- **Accessibility & mobile:** Mobile-first responsive layouts, semantic HTML, keyboard navigation, visible focus states, accessible form labels, and descriptive `alt` text (empty `alt=""` for decorative images).

---

## 6. Definition of Done

A task is **NOT complete** until it is:
- Functional, secure, tested, responsive, accessible, observable, and maintainable.
- Checked against the security, performance, and (for public pages) SEO checklists in `docs/standards/`.
- Passing lint and production build checks with no unresolved critical/high security issues.
- Any accepted exception is explicitly documented with its rationale and owner.
