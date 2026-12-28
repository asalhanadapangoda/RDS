import { z } from "zod";
import {
  CMS_BLOCK_TYPES,
  INQUIRY_STATUSES,
  PROJECT_STATUSES,
  PUBLICATION_STATUSES,
  USER_ROLES,
} from "@rds/shared-types";

export const slugSchema = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase alphanumeric with hyphens");

export const seoMetadataSchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().min(10).max(320),
  canonicalUrl: z.string().url().optional(),
  ogImage: z.string().url().optional(),
  noIndex: z.boolean().optional().default(false),
  keywords: z.array(z.string().trim().min(1).max(60)).max(20).optional(),
});

export const cmsBlockSchema = z.object({
  id: z.string().trim().min(1).max(80),
  type: z.enum(CMS_BLOCK_TYPES),
  visible: z.boolean().default(true),
  order: z.number().int().min(0),
  variant: z.string().trim().max(60).optional(),
  data: z.record(z.string(), z.unknown()),
});

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export const projectFilterQuerySchema = paginationQuerySchema.extend({
  search: z.string().trim().max(120).optional(),
  pillar: slugSchema.optional(),
  business: slugSchema.optional(),
  industry: slugSchema.optional(),
  location: z.string().trim().max(100).optional(),
  status: z.enum(PROJECT_STATUSES).optional(),
  year: z.coerce.number().int().min(2000).max(2100).optional(),
  featured: z.enum(["true", "false"]).optional(),
  sort: z
    .enum(["displayOrder", "newest", "oldest", "title"])
    .default("displayOrder"),
});

export const createInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  companyName: z.string().trim().max(160).optional(),
  email: z.string().trim().email("Valid email address is required").max(180),
  phone: z.string().trim().min(7, "Valid phone number is required").max(30),
  corePillarSlug: slugSchema.optional(),
  businessSlug: slugSchema.optional(),
  projectType: z.string().trim().min(2).max(120),
  projectLocation: z.string().trim().min(2).max(160),
  estimatedBudget: z.string().trim().max(80).optional(),
  expectedTimeline: z.string().trim().max(80).optional(),
  projectDescription: z.string().trim().min(15, "Please describe your project requirements").max(4000),
  privacyConsent: z.literal(true, {
    error: "Privacy consent is required",
  }),
  turnstileToken: z.string().trim().max(2048).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(180),
  password: z.string().min(8).max(128),
});

export const userRoleSchema = z.enum(USER_ROLES);
export const projectStatusSchema = z.enum(PROJECT_STATUSES);
export const publicationStatusSchema = z.enum(PUBLICATION_STATUSES);
export const inquiryStatusSchema = z.enum(INQUIRY_STATUSES);

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
export type ProjectFilterQuery = z.infer<typeof projectFilterQuerySchema>;
export type LoginInput = z.infer<typeof loginSchema>;
