# Database Schema — MongoDB & Mongoose 9 (`apps/api/src/models`)

All 15 required collections use Mongoose schemas with `timestamps: true`, ObjectId references, strict validation, and compound indexes optimized for public queries and admin workflows.

| # | Collection | Model File | Core Relationships & Key Indexes |
| :-: | :--- | :--- | :--- |
| 1 | `users` | `User.js` | Unique `email`; `role` (`super_admin`, `admin`, `editor`, `enquiry_manager`); `passwordHash` & `refreshTokens[]` hidden via `select: false` and `toJSON` transform. |
| 2 | `companies` | `Company.js` | Unique `slug`; `themeKey` (`rds-corporate` \| `avelora-luxury`); refs `logo`, `heroMedia` -> `Media`; index `{ status: 1, displayOrder: 1 }`. |
| 3 | `services` | `Service.js` | Unique `slug`; `companyId` -> `Company`; `pillarNumber` (1–6 for core RDS pillars); `faqItems[]`; index `{ companyId: 1, status: 1, displayOrder: 1 }`. |
| 4 | `projects` | `Project.js` | Unique `slug`; `companyId` -> `Company`; `categoryIds[]` -> `ProjectCategory`; `coverMedia`, `gallery[]`, `videos[]`, `beforeAfterPairs[]` -> `Media`; `showContractValue` defaults `false`; `sourceReferences[]` preserves conflict flags (`CF-01`–`CF-03`); full-text index on `title`, `clientName`, `location`, `overview`. |
| 5 | `projectCategories` | `ProjectCategory.js` | Unique `slug`; 8 canonical categories (Industrial, Warehousing, Commercial, Hospitality, Manufacturing, Dairy and Agricultural, Infrastructure, Interior Design). |
| 6 | `facilities` | `Facility.js` | Unique `slug`; `companyId` -> `Company`; `type` (`workshop` \| `equipment` \| `site-resources`); `areaSqFt` (14,000 sq.ft Thalagala plant); `processes[]`; `equipmentList[]`. |
| 7 | `projectStages` | `ProjectStage.js` | Unique `{ companyId: 1, stageNumber: 1 }`; 8-stage project delivery timeline with deliverables & QA checkpoints. |
| 8 | `media` | `Media.js` | Unique `publicId` (Cloudinary); `secureUrl`, `resourceType`, `folder`, `width`, `height`, `bytes`, `altText`, `caption`, `tags[]`, `sourceDriveFileId`. Never stores binary payloads in MongoDB. |
| 9 | `enquiries` | `Enquiry.js` | Unique `referenceCode` (`RDS-YYYY-XXXXXX` / `AVL-YYYY-XXXXXX`); `businessUnitId` -> `Company`; `attachments[]` metadata/URLs; `status` (`new`, `reviewing`, `contacted`, `in_progress`, `completed`, `closed`); `adminNotes[]`; `ipHash`. |
| 10 | `testimonials` | `Testimonial.js` | `companyId`, optional `projectId`; strict `verified` + `approvedForPublic` public gate (seeded empty — zero fake reviews). |
| 11 | `insights` | `Insight.js` | Unique `slug`; `companyId`, `authorId` -> `User`; `faqItems[]`; full-text search index. |
| 12 | `teamMembers` | `TeamMember.js` | `companyId`, `photo` -> `Media`; `isLeadership`, `messageQuote`; seeded with Managing Director Mr. Dimantha Chanu Ruwan. |
| 13 | `certifications` | `Certification.js` | `companyId`, `type` (`registration` \| `quality` \| `safety` \| `membership`), `identifier`, `verified`; seeded strictly with verified registrations (`PV 00213594`) and QA/safety frameworks. |
| 14 | `siteSettings` | `SiteSetting.js` | Singleton (`key: 'global'`); `heroConfig`, CMS-editable `verifiedStats[]`, `globalContact`, `aeoFaqs[]`, `seoDefaults`, `routeSeoOverrides[]`. |
| 15 | `auditLogs` | `AuditLog.js` | Immutable append-only log (`actorId`, `actorEmail`, `actorRole`, `action`, `resourceType`, `resourceId`, `summary`, `before`, `after`, `ipAddress`, `requestId`, `createdAt`). |
