export const openApiSpec = {
  openapi: '3.1.0',
  info: {
    title: 'RDS Group Corporate Website & CMS API',
    version: '1.0.0',
    description:
      'Modular Express 5 + MongoDB REST API powering RDS Group of Companies, Avelora Interior Solutions, and the integrated Admin CMS.',
  },
  servers: [{ url: '/api/v1', description: 'API v1' }],
  tags: [
    { name: 'Auth' },
    { name: 'Companies' },
    { name: 'Services' },
    { name: 'Projects' },
    { name: 'Facilities' },
    { name: 'Media' },
    { name: 'Enquiries' },
    { name: 'Insights' },
    { name: 'Team' },
    { name: 'Testimonials' },
    { name: 'Certifications' },
    { name: 'Settings' },
    { name: 'Users' },
    { name: 'AuditLogs' },
  ],
  paths: {
    '/auth/login': {
      post: { tags: ['Auth'], summary: 'Authenticate admin user and set HTTP-only JWT cookies' },
    },
    '/auth/refresh': {
      post: { tags: ['Auth'], summary: 'Rotate refresh token and issue a fresh access cookie' },
    },
    '/auth/logout': {
      post: { tags: ['Auth'], summary: 'Revoke active refresh session and clear auth cookies' },
    },
    '/auth/me': {
      get: { tags: ['Auth'], summary: 'Return authenticated user profile and permissions' },
    },
    '/companies': {
      get: { tags: ['Companies'], summary: 'List RDS Group business units' },
      post: { tags: ['Companies'], summary: 'Create business unit (Admin)' },
    },
    '/companies/{slug}': {
      get: { tags: ['Companies'], summary: 'Get business unit details with services & projects' },
    },
    '/services': {
      get: { tags: ['Services'], summary: 'List services & 6 core engineering pillars' },
      post: { tags: ['Services'], summary: 'Create service (Admin)' },
    },
    '/services/{slug}': {
      get: { tags: ['Services'], summary: 'Get service detail by slug' },
    },
    '/projects': {
      get: {
        tags: ['Projects'],
        summary: 'Search, filter, sort, and paginate published projects',
      },
      post: { tags: ['Projects'], summary: 'Create project (Admin)' },
    },
    '/projects/categories': {
      get: { tags: ['Projects'], summary: 'List project categories' },
    },
    '/projects/filters': {
      get: { tags: ['Projects'], summary: 'Return active filter facets from published projects' },
    },
    '/projects/{slug}': {
      get: { tags: ['Projects'], summary: 'Get project case study by slug' },
    },
    '/facilities': {
      get: { tags: ['Facilities'], summary: 'List workshop, equipment, and delivery stages' },
    },
    '/media': {
      get: { tags: ['Media'], summary: 'List media assets (Admin)' },
    },
    '/media/sign-upload': {
      post: { tags: ['Media'], summary: 'Generate secure Cloudinary signed upload parameters' },
    },
    '/enquiries': {
      post: { tags: ['Enquiries'], summary: 'Submit public project enquiry with attachments' },
      get: { tags: ['Enquiries'], summary: 'List enquiries with status filter (Admin)' },
    },
    '/insights': {
      get: { tags: ['Insights'], summary: 'List published engineering insights & guides' },
    },
    '/team': {
      get: { tags: ['Team'], summary: 'List leadership & key team members' },
    },
    '/testimonials': {
      get: { tags: ['Testimonials'], summary: 'List verified approved testimonials' },
    },
    '/certifications': {
      get: { tags: ['Certifications'], summary: 'List verified registrations & QA/safety standards' },
    },
    '/settings': {
      get: { tags: ['Settings'], summary: 'Fetch public global settings, verified stats & AEO FAQs' },
      put: { tags: ['Settings'], summary: 'Update global website settings (Admin)' },
    },
    '/admin/users': {
      get: { tags: ['Users'], summary: 'List admin users (Super Admin)' },
      post: { tags: ['Users'], summary: 'Create admin user (Super Admin)' },
    },
    '/audit-logs': {
      get: { tags: ['AuditLogs'], summary: 'List immutable audit logs (Admin)' },
    },
  },
};

export default openApiSpec;
