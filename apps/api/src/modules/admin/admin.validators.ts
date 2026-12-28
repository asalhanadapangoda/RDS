import {
  cmsBlockSchema,
  inquiryStatusSchema,
  paginationQuerySchema,
  projectStatusSchema,
  publicationStatusSchema,
  seoMetadataSchema,
  slugSchema,
} from "@rds/validation";
import { z } from "zod";

export const objectIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, "Invalid resource ID");

export const adminProjectCreateSchema = z.object({
  title: z.string().trim().min(3).max(180),
  slug: slugSchema,
  summary: z.string().trim().min(10).max(500),
  description: z.string().trim().min(10),
  businessId: objectIdSchema,
  corePillarIds: z.array(objectIdSchema).min(1),
  industryIds: z.array(objectIdSchema).default([]),
  serviceIds: z.array(objectIdSchema).default([]),
  clientId: objectIdSchema.optional(),
  consultant: z.string().trim().max(160).optional(),
  location: z.string().trim().min(2).max(160),
  status: projectStatusSchema.default("planned"),
  publicationStatus: publicationStatusSchema.default("draft"),
  scope: z.array(z.string().trim().min(1).max(200)).default([]),
  specifications: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).default({}),
  areaSqFt: z.number().nonnegative().optional(),
  durationMonths: z.number().nonnegative().optional(),
  contractValueLKR: z.number().nonnegative().optional(),
  showContractValue: z.boolean().default(false),
  startedAt: z.coerce.date().optional(),
  expectedCompletionAt: z.coerce.date().optional(),
  completedAt: z.coerce.date().optional(),
  engineeringChallenges: z.string().trim().optional(),
  engineeringSolutions: z.string().trim().optional(),
  coverImageId: objectIdSchema.optional(),
  galleryIds: z.array(objectIdSchema).default([]),
  videoIds: z.array(objectIdSchema).default([]),
  featured: z.boolean().default(false),
  homepageVisibility: z.boolean().default(false),
  displayOrder: z.number().int().default(0),
  seo: seoMetadataSchema.optional(),
});

export const adminProjectUpdateSchema = adminProjectCreateSchema.partial();

export const publicationTransitionSchema = z.object({
  publicationStatus: publicationStatusSchema,
});

export const createProjectUpdateSchema = z.object({
  title: z.string().trim().min(3).max(180),
  description: z.string().trim().min(5),
  date: z.coerce.date(),
  constructionStage: z.string().trim().min(2).max(120),
  verifiedProgressPercent: z.number().min(0).max(100).optional(),
  photoIds: z.array(objectIdSchema).default([]),
  videoIds: z.array(objectIdSchema).default([]),
  publicationStatus: publicationStatusSchema.default("draft"),
});

export const signMediaSchema = z.object({
  folder: z.string().trim().min(1).max(80).default("general"),
});

export const registerMediaSchema = z.object({
  publicId: z.string().trim().min(2).max(240),
  url: z.string().url(),
  secureUrl: z.string().url(),
  resourceType: z.enum(["image", "video", "raw"]).default("image"),
  format: z.string().trim().max(20).optional(),
  mimeType: z.string().trim().min(3).max(100),
  bytes: z.number().nonnegative().optional(),
  width: z.number().nonnegative().optional(),
  height: z.number().nonnegative().optional(),
  folder: z.string().trim().default("rds-group/general"),
  category: z.string().trim().max(60).optional(),
  alt: z.string().trim().min(2).max(240),
  caption: z.string().trim().max(400).optional(),
});

export const updateInquirySchema = z.object({
  status: inquiryStatusSchema.optional(),
  assignedTo: objectIdSchema.optional(),
  note: z.string().trim().min(2).max(1500).optional(),
});

export const updateStatSchema = z.object({
  label: z.string().trim().min(2).max(140).optional(),
  value: z.string().trim().min(1).max(60).optional(),
  numericValue: z.number().optional(),
  reportingPeriod: z.string().trim().min(2).max(120).optional(),
  verificationDate: z.coerce.date().optional(),
  approvedForPublicDisplay: z.boolean().optional(),
});

export const upsertPageSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug: slugSchema,
  template: z.string().trim().max(60).default("default"),
  contentBlocks: z.array(cmsBlockSchema).default([]),
  seo: seoMetadataSchema.optional(),
  publicationStatus: publicationStatusSchema.default("draft"),
});

export const adminListQuerySchema = paginationQuerySchema.extend({
  status: z.string().trim().max(40).optional(),
  publicationStatus: publicationStatusSchema.optional(),
  search: z.string().trim().max(120).optional(),
});
