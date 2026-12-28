# Secure Software Development Standard

## MERN Stack | OWASP Top 10 | Secure-by-Design

**Purpose:** Make security a mandatory part of every development task, from architecture and coding to testing, deployment, and maintenance.

## 1. Mandatory engineering rules

- Treat all client input, uploaded files, API requests, cookies, headers, URLs, database values, and third-party responses as untrusted.
- Enforce security on the server. Frontend validation improves usability but never replaces backend validation or authorization.
- Apply least privilege, deny-by-default authorization, secure defaults, and defense in depth.
- Never hardcode secrets, credentials, private keys, tokens, or production configuration in source code.
- Never log passwords, access tokens, session IDs, payment details, or sensitive personal data.
- Use maintained, supported dependencies. Pin and review dependency versions; remove unused packages.
- Every endpoint must have an explicit authentication and authorization decision.
- Security checks must run in local development and CI/CD. Do not release with unresolved critical or high-severity findings without documented approval and mitigation.

## 2. OWASP Top 10 (2021) coverage

### A01 --- Broken Access Control

- Deny access by default; check permissions on every protected server-side operation.
- Verify object ownership and tenant boundaries for every ID supplied by the client.
- Prevent IDOR/BOLA by querying resources within the authenticated user's permitted scope.
- Enforce role- and permission-based access on the backend, not just by hiding UI controls.
- Restrict CORS, HTTP methods, administrative routes, file access, and cross-tenant operations.
- Test horizontal and vertical privilege escalation.

### A02 --- Cryptographic Failures

- Use HTTPS/TLS for all production traffic; redirect HTTP to HTTPS and enable HSTS after validating deployment.
- Use a modern password-hashing algorithm such as Argon2id (or an appropriately configured bcrypt implementation); never encrypt or store plaintext passwords.
- Use established, maintained cryptographic libraries. Do not design custom cryptography.
- Encrypt sensitive data in transit and at rest where required by the threat model and applicable law.
- Manage keys and secrets in a dedicated secret manager; rotate and revoke them safely.
- Avoid weak algorithms, hardcoded keys, predictable tokens, and unnecessary sensitive-data collection.

### A03 --- Injection

- Use Mongoose query objects and allowlisted query fields; never construct MongoDB operators directly from untrusted input.
- Validate and normalize input with a schema validator such as Zod, Joi, or express-validator.
- Avoid unsafe dynamic evaluation, shell execution, and string-built database queries.
- Escape output for its context and use safe templating.
- Use parameterized queries for any SQL services and safe APIs for operating-system commands.
- Test NoSQL injection, XSS, command injection, and server-side template injection.

### A04 --- Insecure Design

- Threat-model critical features, trust boundaries, data flows, and abuse cases before implementation.
- Define security requirements and authorization rules in the design and acceptance criteria.
- Apply rate limits, quotas, transaction limits, and anti-automation controls to sensitive workflows.
- Use secure recovery, verification, payment, invitation, and account-change flows.
- Avoid exposing sensitive business logic or relying on frontend-only controls.

### A05 --- Security Misconfiguration

- Disable debug mode, stack traces, directory listings, sample routes, and default credentials in production.
- Set secure HTTP headers with Helmet; configure CSP deliberately and test it.
- Restrict CORS to known origins and required methods/headers; never use wildcard origins with credentials.
- Keep MongoDB, Redis, internal services, and admin interfaces off the public internet unless explicitly required and protected.
- Use separate environment configurations and least-privilege service accounts.
- Review cloud storage permissions, DNS, TLS, reverse proxy, container, and deployment settings.

### A06 --- Vulnerable and Outdated Components

- Maintain an inventory of direct and transitive dependencies.
- Run `npm audit` and an approved Software Composition Analysis tool in CI.
- Review advisories, package ownership, release activity, and dependency provenance.
- Update vulnerable packages promptly; remove abandoned or unnecessary dependencies.
- Generate and retain an SBOM for release artifacts where practical.
- Pin versions and use lockfiles; review dependency changes before merging.

### A07 --- Identification and Authentication Failures

- Use established authentication libraries and secure session/token patterns.
- Prefer short-lived access tokens and rotated, revocable refresh tokens where token authentication is required.
- Store browser session credentials in `HttpOnly`, `Secure`, appropriately `SameSite` cookies; avoid localStorage for long-lived credentials.
- Protect login, signup, password reset, MFA, and verification endpoints with rate limits and abuse detection.
- Use MFA for administrators and sensitive accounts.
- Return generic authentication errors; prevent account enumeration.
- Invalidate sessions after password changes, account compromise, or logout as appropriate.

### A08 --- Software and Data Integrity Failures

- Protect CI/CD pipelines, build credentials, deployment permissions, and release branches.
- Review code and dependency changes; use trusted registries and lockfiles.
- Verify webhook signatures and reject replayed or stale events.
- Validate serialized data and never deserialize untrusted data using unsafe mechanisms.
- Protect update and artifact distribution processes; sign artifacts where supported.

### A09 --- Security Logging and Monitoring Failures

- Record authentication events, authorization failures, privileged actions, validation failures, and security-relevant changes.
- Include timestamps, request/correlation IDs, actor IDs where appropriate, action, outcome, and source context.
- Redact secrets and sensitive personal data from logs.
- Centralize logs, restrict access, protect integrity, and define retention.
- Alert on suspicious login patterns, privilege changes, unusual API volume, and repeated failures.
- Test that alerts work and define an incident response process.

### A10 --- Server-Side Request Forgery (SSRF)

- Avoid accepting arbitrary URLs for server-side fetching.
- Allowlist trusted destinations, schemes, ports, and hosts.
- Resolve and validate DNS results; block loopback, private, link-local, and cloud metadata IP ranges.
- Revalidate redirects and prevent DNS rebinding where relevant.
- Apply outbound network restrictions and short timeouts.
- Never forward internal credentials or headers to user-controlled destinations.

## 3. MERN-specific security requirements

### Express / Node.js API

- Use Helmet, strict CORS, request size limits, rate limiting, and secure error handling.
- Validate `req.body`, `req.params`, and `req.query` with explicit schemas.
- Use centralized authentication and authorization middleware.
- Set safe cookie options and implement CSRF protection when cookie-based authentication is used.
- Do not expose internal errors, filesystem paths, environment variables, or stack traces.
- Configure proxy trust correctly; do not blindly trust forwarded headers.
- Set request timeouts and limits for uploads, JSON bodies, and expensive operations.

### MongoDB / Mongoose

- Require authentication and network restrictions for MongoDB.
- Use a least-privilege database user per application/service.
- Validate schemas, types, lengths, enums, and allowed fields.
- Never pass raw user objects into `$set`, `find`, `sort`, or aggregation stages.
- Allowlist sortable/filterable fields and limit result sizes.
- Add indexes for access patterns; avoid leaking sensitive fields in API responses.
- Back up data securely and test restoration.

### React frontend

- Do not store secrets or privileged credentials in frontend bundles.
- Treat browser state as user-controlled; repeat all security decisions on the API.
- Avoid `dangerouslySetInnerHTML`; if unavoidable, sanitize with a reputable library and context-appropriate policy.
- Use safe link handling and avoid unsafe URL schemes.
- Keep dependencies current and prevent sensitive data from entering analytics or browser logs.
- Apply CSP and other security headers at the server/CDN layer.

### File uploads

- Allowlist file types and extensions; verify actual file signatures (MIME sniffing alone is insufficient).
- Limit file size, count, and upload frequency.
- Generate server-side filenames; never trust user-supplied paths.
- Store uploads outside the web root or in private object storage.
- Scan files where appropriate; prevent executable content from being served inline.
- Authorize upload, download, preview, and deletion separately.

## 4. Secure coding and review checklist

- [ ] Authentication and authorization are enforced server-side on every relevant route.
- [ ] Input schemas, output shaping, and safe database operations are implemented.
- [ ] Secrets are externalized and never committed.
- [ ] HTTPS, secure cookies, CORS, CSP, and security headers are configured.
- [ ] Rate limits and abuse controls protect sensitive endpoints.
- [ ] Errors and logs do not disclose sensitive information.
- [ ] Dependencies, containers, and infrastructure are scanned.
- [ ] Uploads and outbound network requests are restricted.
- [ ] Tenant isolation and object ownership are tested.
- [ ] Backups, recovery, monitoring, and incident response are documented.

## 5. Required security testing

- Unit tests for validation, authentication, authorization, and permission boundaries.
- API integration tests for unauthenticated, unauthorized, cross-user, and cross-tenant access.
- SAST, dependency scanning, secret scanning, and container/IaC scanning in CI.
- DAST against a staging environment.
- Manual security review for authentication, payment, file upload, admin, and sensitive-data workflows.
- Penetration testing before major launches and after material architecture changes.

## 6. Release gate

Do not release until:

1. Critical and high findings are fixed or formally risk-accepted by the accountable owner.
2. Security tests pass.
3. Secrets and production configuration are verified.
4. Database backups and recovery have been tested.
5. Logging, alerting, and incident contacts are ready.

**Reference:** OWASP Top 10:2021 is an awareness document, not a complete security standard. Also consider OWASP ASVS, OWASP API Security Top 10, Cheat Sheet Series, and the project's legal and regulatory requirements.
