# Testing & Quality Assurance Guide

## Automated Test Architecture
1. **Backend API, Database & OWASP Security Tests (`apps/api/tests/`):**
   - Powered by **Vitest + Supertest + `mongodb-memory-server`** (real MongoDB 7.0.24 engine, zero external DB required for CI).
   - Verifies `/health`, `/ready`, verified seed integrity (4 companies, 6 core pillars, 8 stages, 14,000 sq.ft workshop, zero fake testimonials, `contractValueLKR` redaction when `showContractValue: false`), project explorer filtering/pagination, magic-byte file upload security (rejecting spoofed PDFs), `HttpOnly` JWT cookies, double-submit CSRF rejection (`403 CSRF_INVALID`), refresh token rotation & reuse family revocation (`401 TOKEN_REUSE`), RBAC privilege boundaries (`enquiry_manager` vs `super_admin`), and immutable audit logs.
2. **Frontend Component, Routing & Validation Tests (`apps/web/src/app.test.jsx`):**
   - Powered by **Vitest + React Testing Library + jsdom**.
   - Verifies all flagship homepage sections, Avelora `data-brand="avelora"` theme switching, interactive Project Explorer search/filtering, Zod validation on `/contact`, and branded 404 handling.
3. **End-to-End Cross-Viewport Tests (`apps/web/e2e/public-and-admin.spec.js`):**
   - Powered by **Playwright** across Desktop Chrome, Tablet (iPad), and Mobile Chrome (Pixel 7) viewports.
   - Verifies core public journeys, Avelora studio transition, and `/admin/dashboard` unauthenticated redirect protection.
4. **Design System WCAG 2.2 AA Contrast Verification:**
   - All 13 corporate & Avelora colour token pairs verified programmatically (`4.87:1` – `17.6:1`).

## Running Tests
```bash
# Run all unit, RTL, API, and OWASP security tests across the monorepo
pnpm test

# Run API tests only
pnpm --filter @rds/api test

# Run Web component tests only
pnpm --filter @rds/web test

# Run Playwright E2E tests (requires browsers installed via `pnpm --filter @rds/web exec playwright install`)
pnpm --filter @rds/web build
pnpm --filter @rds/web exec playwright test
```
