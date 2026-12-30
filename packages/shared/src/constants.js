/**
 * Canonical Domain Constants & RBAC Matrix for RDS Group Ecosystem
 */

export const USER_ROLES = Object.freeze({
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  EDITOR: 'editor',
  ENQUIRY_MANAGER: 'enquiry_manager',
});

export const USER_ROLE_LIST = Object.freeze(Object.values(USER_ROLES));

export const ROLE_PERMISSIONS = Object.freeze({
  [USER_ROLES.SUPER_ADMIN]: ['*'],
  [USER_ROLES.ADMIN]: [
    'dashboard:read',
    'companies:read',
    'companies:write',
    'projects:read',
    'projects:write',
    'projects:publish',
    'services:read',
    'services:write',
    'facilities:read',
    'facilities:write',
    'media:read',
    'media:write',
    'media:delete',
    'enquiries:read',
    'enquiries:write',
    'insights:read',
    'insights:write',
    'insights:publish',
    'team:read',
    'team:write',
    'testimonials:read',
    'testimonials:write',
    'certifications:read',
    'certifications:write',
    'seo:read',
    'seo:write',
    'settings:read',
    'settings:write',
    'audit:read',
  ],
  [USER_ROLES.EDITOR]: [
    'dashboard:read',
    'companies:read',
    'projects:read',
    'projects:write',
    'services:read',
    'services:write',
    'facilities:read',
    'facilities:write',
    'media:read',
    'media:write',
    'insights:read',
    'insights:write',
    'team:read',
    'team:write',
    'testimonials:read',
    'seo:read',
    'seo:write',
  ],
  [USER_ROLES.ENQUIRY_MANAGER]: ['dashboard:read', 'enquiries:read', 'enquiries:write'],
});

export function hasPermission(role, permission) {
  const perms = ROLE_PERMISSIONS[role];
  if (!perms) return false;
  return perms.includes('*') || perms.includes(permission);
}

export const CONTENT_STATUSES = Object.freeze({
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
});

export const CONTENT_STATUS_LIST = Object.freeze(Object.values(CONTENT_STATUSES));

export const PROJECT_STATES = Object.freeze({
  COMPLETED: 'completed',
  ONGOING: 'ongoing',
});

export const PROJECT_STATE_LIST = Object.freeze(Object.values(PROJECT_STATES));

export const ENQUIRY_STATUSES = Object.freeze({
  NEW: 'new',
  REVIEWING: 'reviewing',
  CONTACTED: 'contacted',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CLOSED: 'closed',
});

export const ENQUIRY_STATUS_LIST = Object.freeze(Object.values(ENQUIRY_STATUSES));

export const BUSINESS_UNIT_SLUGS = Object.freeze({
  RDS_BUILDING_CONSTRUCTORS: 'rds-building-constructors',
  RDS_ROOFING: 'rds-roofing',
  RDS_HEAVY_SOLUTIONS: 'rds-heavy-solutions',
  AVELORA: 'avelora',
});

export const BUSINESS_UNIT_SLUG_LIST = Object.freeze(Object.values(BUSINESS_UNIT_SLUGS));

export const THEME_KEYS = Object.freeze({
  RDS_CORPORATE: 'rds-corporate',
  AVELORA_LUXURY: 'avelora-luxury',
});

export const CANONICAL_PROJECT_CATEGORIES = Object.freeze([
  { name: 'Industrial', slug: 'industrial' },
  { name: 'Warehousing', slug: 'warehousing' },
  { name: 'Commercial', slug: 'commercial' },
  { name: 'Hospitality', slug: 'hospitality' },
  { name: 'Manufacturing', slug: 'manufacturing' },
  { name: 'Dairy and Agricultural', slug: 'dairy-and-agricultural' },
  { name: 'Infrastructure', slug: 'infrastructure' },
  { name: 'Interior Design', slug: 'interior-design' },
]);

export const CORE_EXPERTISE_SLUGS = Object.freeze([
  'pre-engineered-steel-buildings',
  'structural-steel-fabrication',
  'roofing-and-wall-cladding',
  'mezzanine-floors-and-staircases',
  'civil-and-turnkey-construction',
  'crane-erection-and-logistics',
]);

export const ENQUIRY_UPLOAD_LIMITS = Object.freeze({
  MAX_FILES: 3,
  MAX_FILE_SIZE_BYTES: 10 * 1024 * 1024, // 10 MB
  ALLOWED_MIME_TYPES: [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ],
  ALLOWED_EXTENSIONS: ['.pdf', '.jpg', '.jpeg', '.png', '.webp', '.docx'],
});
