# Phase 01 — Content Verification & Conflict Register

**Verified Sources:**
1. `data/rds-company-profile.json` / `documents/rds-company-profile.md` (Corporate Profile 19p, Tender Experience & Contract Value Statement dated 02-Oct-2026, Individual Ongoing Project Details 01–03)
2. `data/avlora-interior-solutions.json` / `documents/avlora-interior-solutions-profile.md` (Interior design division brochure — standardized to **Avelora Interior Solutions**)
3. `data/rds-projects-drive.json` / `documents/rds-projects-drive-catalog.md` (Google Drive `RDS Project` folder: 11 folders, 71 `.jpeg` images, 8 `.mp4` videos)

---

## 1. Identified Document Conflicts (Flagged for Admin Review Before Public Contract Disclosure)

| ID | Project | Source A | Source B | Resolution in Initial Seed |
| :--- | :--- | :--- | :--- | :--- |
| **CF-01** | Colombo 01 Hotel | Tender Statement (02-Oct-2026): *Hotel Building – Colombo 01*, Client: `Senura Engineering`, `LKR 45M`, **Completed** | Ongoing Details #03: *Proposed Boutique Hotel*, Client: `Mr. Rohan Paulas`, Mudalige Mw, Colombo 01, `LKR 86M`, **Ongoing** (`01/07/2025 – 30/12/2026`); Drive: `Ongoing Projects/Colombo Hotel Project` | Seeded as two distinct records with `sourceReferences[]` preserved; `showContractValue: false` until admin verifies whether they are separate contracts or phases. |
| **CF-02** | Magna Wealth Steel Building | Tender Statement: *Office Building – Nugegoda*, `LKR 81M`, 3 Months, Client blank | Ongoing Details #02: *Steel Super Structure at No 04, Jayasinghe Rd, Colombo 05*, Client: `Magna Welth (Pvt) Ltd`, `LKR 68,979,596.07` (`31/07/2026 – 31/12/2026`); Corporate Profile p.16: `Nugegoda` | Seeded as `ongoing`, normalized client `Magna Wealth (Pvt) Ltd`, both source values stored in `sourceReferences[]`, `showContractValue: false`. |
| **CF-03** | Amagi Secret Tangalle | Tender Statement: `LKR 40,000,000.00` (rounded), 6 Months | Ongoing Details #01: *Proposed Boutique Villas*, `LKR 40,152,760.20`, `28/03/2026 – 31/12/2026` | Seeded as `ongoing` with exact `40152760.20` and both source references; `showContractValue: false`. |
| **CF-04** | Brand Spelling | Brochure line 1: `Avlora Interior Solutions` | Spec & brochure body: `Avelora Interior Solutions` | Standardized to **Avelora Interior Solutions** everywhere (`Avlora` kept as internal alternate alias). |

---

## 2. Draft / Missing Fields Reserved for Admin Completion (Never Fabricated)

- **Projects without Drive folders yet:** `Exclusive Cafeteria – Nuwara Eliya` (`SIEM (Pvt) Ltd`), `ABANS GAC Car Showroom`, `John Keells Logistics – Seeduwa`, `Uma Oya Control Building`, and `Avelora Interior Solutions` galleries.
- **Unverified technical specs:** Exact crane tonnage capacities, roofing sheet gauge/coating tables, official social media URLs, approved high-resolution client logo files, and public approval flags for per-project contract values (`showContractValue` defaults to `false`).
