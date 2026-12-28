export const USER_ROLES = [
  "super_admin",
  "group_admin",
  "business_manager",
  "project_manager",
  "content_editor",
  "marketing_manager",
] as const;

export type UserRole = (typeof USER_ROLES)[number];

export const PROJECT_STATUSES = [
  "planned",
  "ongoing",
  "completed",
  "on_hold",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PUBLICATION_STATUSES = [
  "draft",
  "in_review",
  "published",
  "archived",
] as const;

export type PublicationStatus = (typeof PUBLICATION_STATUSES)[number];

export const INQUIRY_STATUSES = [
  "new",
  "contacted",
  "in_discussion",
  "proposal_sent",
  "won",
  "closed",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const CMS_BLOCK_TYPES = [
  "hero",
  "rich_text",
  "image_and_text",
  "video",
  "statistics",
  "core_pillar_grid",
  "business_division_grid",
  "project_showcase",
  "project_carousel",
  "image_gallery",
  "timeline",
  "technical_specifications",
  "equipment_showcase",
  "faq",
  "client_logos",
  "testimonials",
  "contact_form",
  "call_to_action",
  "download_section",
] as const;

export type CmsBlockType = (typeof CMS_BLOCK_TYPES)[number];

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  noIndex?: boolean;
  keywords?: string[];
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  requestId?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedApiResponse<T> {
  success: true;
  data: T[];
  pagination: PaginationMeta;
  requestId?: string;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  requestId?: string;
}

export interface MediaAssetRef {
  id: string;
  url: string;
  alt: string;
  width?: number;
  height?: number;
  mimeType?: string;
  caption?: string;
}

export interface CorePillarSummary {
  id: string;
  pillarNumber: string;
  name: string;
  slug: string;
  shortDescription: string;
  themeVariant: "rds-dark" | "rds-light" | "avelora-warm";
  heroImage?: MediaAssetRef;
  displayOrder: number;
}

export interface BusinessDivisionSummary {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  themeVariant: "rds-core" | "rds-roofing" | "rds-heavy" | "avelora-warm";
}
