# RDS Group Admin CMS — Operations Guide (`/admin`)

## 1. Accessing the CMS
Navigate to `/admin/login` on your deployed site (e.g. `https://rdsgroup.lk/admin/login`). The Admin CMS is automatically code-split from the public site and excluded from search engine indexing (`noindex, nofollow`, disallowed in `robots.txt`).

## 2. Role Permissions
- **Super Admin (`super_admin`):** Full control across all 14 modules including User & RBAC management and permanent deletion.
- **Admin (`admin`):** Full content publishing, project publication, enquiry management, media management, SEO/Settings, and Audit Logs.
- **Editor (`editor`):** Create/edit draft projects, services, insights, facilities, team profiles, and upload media (projects authored by Editors stay `draft` until published by an Admin).
- **Enquiry Manager (`enquiry_manager`):** Access to Dashboard summary and Customer Enquiries workflow only.

## 3. Managing Projects & Conflict Verification
1. Open **Projects** (`/admin/projects`) to create, edit, preview (`/projects/:slug?preview=true`), publish, or archive case studies.
2. Assign every project to its proper **Business Unit** (e.g., `RDS Building Constructors` vs. `Avelora Interior Solutions`) and actual **Project Categories**.
3. **Contract Value Governance:** `Approve Contract Value Disclosure` (`showContractValue`) defaults to **Off**. Review documented source conflicts (`CF-01` Colombo 01 Hotel, `CF-02` Magna Wealth, `CF-03` Amagi Secret Tangalle) before enabling public contract value visibility.

## 4. Uploading Photography & Videos (Cloudinary Signed Uploads)
1. Open **Media Library** (`/admin/media`) and click **Upload Media (Signed)**.
2. Choose the target folder (`projects`, `facilities`, `avelora`, `insights`), enter descriptive **SEO Alt Text**, and select an image or MP4/WebM video.
3. Files upload directly to Cloudinary over a signed channel and are immediately selectable as Cover or Gallery media in Projects and Services.

## 5. Managing Customer Enquiries
1. Open **Enquiries** (`/admin/enquiries`) and filter by status (`new`, `reviewing`, `contacted`, `in_progress`, `completed`, `closed`).
2. Click **Inspect** on any enquiry to view customer details, download attached drawings/PDFs, update status/priority, and append timestamped internal follow-up notes.

## 6. Editing Verified Statistics, SEO & Testimonials
- **Settings (`/admin/settings`):** Edit hero messaging, global contact details, and homepage verified metrics without touching code.
- **SEO & AEO (`/admin/seo`):** Update default metadata and AEO FAQ items powering Schema.org `FAQPage`.
- **Testimonials (`/admin/testimonials`):** Only enable `Publish Publicly` after written client verification is confirmed.
- **Audit Logs (`/admin/audit-logs`):** Review every login, failed login, content change, and security event.
