# Security Architecture & OWASP Top 10 Controls

## 1. Authentication & Session Hardening
- **Password Hashing:** `bcryptjs` with work factor `12` (`apps/api/src/modules/auth/auth.service.js`).
- **HTTP-Only Cookies:** JWT access tokens (`15m`) and refresh tokens (`7d`) are stored exclusively in `HttpOnly`, `SameSite=Strict` (production), `Secure` cookies — never in `localStorage`.
- **Refresh Token Rotation & Reuse Detection:** Refresh tokens are stored as SHA-256 hashes tagged with a `familyId`. Reusing an already-rotated token immediately revokes the entire session family and writes an `auth.refresh.reuse_detected` audit log.
- **Brute-Force Protection:** 5 consecutive failed logins trigger a 15-minute account lockout (`423 ACCOUNT_LOCKED`) alongside IP-based `express-rate-limit` on `/api/v1/auth/*`.

## 2. Independent Role-Based Access Control (RBAC)
Every protected backend route independently verifies authentication and permissions via `requireAuth`, `requirePermission`, or `requireRoles` (`packages/shared/src/constants.js`):
- `super_admin` — Full platform & user management access.
- `admin` — Full CMS publishing, enquiry management, media deletion, SEO/settings, and audit log read access.
- `editor` — Draft content authoring and media uploads (cannot publish projects directly or manage users).
- `enquiry_manager` — Dashboard summary and enquiry workflow management only.

## 3. CSRF, Injection & Upload Defense
- **CSRF Protection:** Cookie-authenticated mutating requests (`POST`, `PUT`, `PATCH`, `DELETE`) require a matching `X-CSRF-Token` header verified against the `rds_csrf_token` cookie (`verifyCsrf`).
- **NoSQL Injection Prevention:** `sanitizeRequestMiddleware` recursively strips `$`-prefixed operators, dot keys, and prototype-pollution keys (`__proto__`, `constructor`, `prototype`) before Zod schema validation.
- **File Upload Hardening:** `apps/api/src/middleware/upload.js` enforces file count (max 3), file size (max 10 MB), allowlisted MIME + file extensions, AND **binary magic-byte signature validation** (`%PDF`, JPEG, PNG, WEBP, DOCX ZIP header) to reject spoofed executables.
- **HTML Output Escaping:** All Nodemailer HTML notification emails escape user-submitted values via `escapeHtml()`.

## 4. Transport, Headers & Secrets Hygiene
- Helmet security headers, `x-powered-by` disabled, strict CORS allowlist (`CORS_ORIGIN`).
- Secrets are redacted from Pino structured logs (`authorization`, `cookie`, `password`, `refreshToken`).
- Real `.env` files are git-ignored; rotate `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, MongoDB credentials, Cloudinary secret, and seeded Super Admin password before production launch.
