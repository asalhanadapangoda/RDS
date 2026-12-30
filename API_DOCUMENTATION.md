# REST API Documentation (`/api/v1`)

Interactive OpenAPI 3.1 documentation is served live by the API at:
- **Swagger UI:** `GET /api/docs`
- **Raw OpenAPI JSON:** `GET /api/docs.json`
- **Health / Readiness:** `GET /health` · `GET /ready`

## Response Envelope
All endpoints return a consistent JSON structure:
```json
{
  "success": true,
  "data": {},
  "meta": { "page": 1, "limit": 12, "total": 11, "totalPages": 1 },
  "requestId": "uuid"
}
```

## Endpoint Reference

### Authentication (`/api/v1/auth`)
- `POST /auth/login` — Authenticates credentials, sets `HttpOnly` cookies (`rds_access_token`, `rds_refresh_token`) and double-submit `rds_csrf_token`.
- `POST /auth/refresh` — Rotates refresh token; detects reuse and revokes token family.
- `POST /auth/logout` — Revokes active session family and clears auth cookies.
- `GET /auth/me` — Returns current user profile & permissions (Auth required).
- `POST /auth/change-password` — Updates password and invalidates all active sessions (Auth + CSRF).

### Public & CMS Content Endpoints
- `GET /companies` · `GET /companies/:slug` · `POST /companies` · `PUT /companies/:id`
- `GET /services` (`?companySlug=&pillarsOnly=true&featured=true`) · `GET /services/:slug` · `POST /services` · `PUT /services/:id` · `DELETE /services/:id`
- `GET /projects` (`?category=&company=&projectState=&location=&featured=&search=&sort=&page=&limit=`)
- `GET /projects/categories` · `GET /projects/filters` · `GET /projects/:slug` (`?preview=true` for authenticated preview)
- `POST /projects` · `PUT /projects/:id` · `DELETE /projects/:id` (archives by default; `?hard=true` restricted to `super_admin`)
- `GET /facilities` · `GET /facilities/stages` · `POST /facilities` · `PUT /facilities/:id` · `PUT /facilities/stages/:id`
- `GET /insights` · `GET /insights/:slug` · `POST /insights` · `PUT /insights/:id` · `DELETE /insights/:id`
- `GET /team` · `POST /team` · `PUT /team/:id` · `DELETE /team/:id`
- `GET /testimonials` (public returns `verified: true` & `approvedForPublic: true` only) · `POST /testimonials` · `PUT /testimonials/:id` · `DELETE /testimonials/:id`
- `GET /certifications` · `POST /certifications` · `PUT /certifications/:id` · `DELETE /certifications/:id`
- `GET /settings` · `PUT /settings` · `GET /settings/dashboard` (Admin KPI summary)

### Media & Enquiries
- `GET /media` · `POST /media/sign-upload` (Cloudinary HMAC signed params) · `POST /media/register` · `POST /media/upload` · `PUT /media/:id` · `DELETE /media/:id`
- `POST /enquiries` — Public `multipart/form-data` or JSON submission (up to 3 attachments: PDF/JPG/PNG/WEBP/DOCX, 10 MB max, magic-byte verified, rate-limited, honeypot-protected, dispatches Nodemailer email).
- `GET /enquiries` · `GET /enquiries/:id` · `PATCH /enquiries/:id` (status, priority, assignee, follow-up date, internal notes).

### Governance
- `GET /admin/users` · `POST /admin/users` · `PUT /admin/users/:id` (`super_admin` only)
- `GET /audit-logs` (`super_admin` / `admin`)
