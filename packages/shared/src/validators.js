import { z } from 'zod';
import {
  CONTENT_STATUS_LIST,
  ENQUIRY_STATUS_LIST,
  PROJECT_STATE_LIST,
  USER_ROLE_LIST,
} from './constants.js';

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const objectIdRegex = /^[a-fA-F0-9]{24}$/;

export const objectIdSchema = z.string().regex(objectIdRegex, 'Invalid identifier');

export const seoMetaSchema = z
  .object({
    title: z.string().trim().max(120).optional().default(''),
    description: z.string().trim().max(320).optional().default(''),
    canonicalUrl: z.string().trim().max(300).optional().default(''),
    ogImage: z.string().trim().max(500).optional().default(''),
    noIndex: z.boolean().optional().default(false),
    keywords: z.array(z.string().trim().max(60)).max(20).optional().default([]),
  })
  .optional();

export const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').toLowerCase(),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
});

export const createUserSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().toLowerCase(),
  password: z
    .string()
    .min(10, 'Password must be at least 10 characters')
    .max(128)
    .regex(/[A-Z]/, 'Password must contain an uppercase letter')
    .regex(/[a-z]/, 'Password must contain a lowercase letter')
    .regex(/[0-9]/, 'Password must contain a number'),
  role: z.enum(USER_ROLE_LIST),
  isActive: z.boolean().optional().default(true),
});

export const updateUserSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  role: z.enum(USER_ROLE_LIST).optional(),
  isActive: z.boolean().optional(),
  password: z
    .string()
    .min(10)
    .max(128)
    .regex(/[A-Z]/)
    .regex(/[a-z]/)
    .regex(/[0-9]/)
    .optional(),
});

export const publicEnquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  companyName: z.string().trim().max(150).optional().default(''),
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  phone: z
    .string()
    .trim()
    .min(7, 'Please provide a valid phone number')
    .max(30)
    .regex(/^[+\d\s\-()]+$/, 'Phone contains invalid characters'),
  country: z.string().trim().min(2, 'Country is required').max(80).default('Sri Lanka'),
  businessUnitSlug: z.string().trim().min(2, 'Please select a business unit').max(80),
  serviceCategory: z.string().trim().min(2, 'Please select a service category').max(120),
  projectLocation: z.string().trim().min(2, 'Project location is required').max(160),
  projectDescription: z
    .string()
    .trim()
    .min(15, 'Please provide at least 15 characters describing your project')
    .max(4000),
  estimatedSize: z.string().trim().max(120).optional().default(''),
  sourcePage: z.string().trim().max(200).optional().default(''),
  website: z.string().max(0, 'Invalid submission').optional().default(''), // Honeypot
});

export const updateEnquiryAdminSchema = z.object({
  status: z.enum(ENQUIRY_STATUS_LIST).optional(),
  priority: z.enum(['low', 'normal', 'high', 'urgent']).optional(),
  assignedTo: objectIdSchema.nullable().optional(),
  followUpDate: z.string().datetime().nullable().optional(),
  note: z.string().trim().min(1).max(2000).optional(),
});

export const projectWriteSchema = z.object({
  title: z.string().trim().min(3).max(180),
  slug: z.string().trim().regex(slugRegex, 'Slug must be lowercase kebab-case').max(180).optional(),
  companyId: objectIdSchema,
  categoryIds: z.array(objectIdSchema).min(1, 'Select at least one project category'),
  clientName: z.string().trim().max(160).optional().default(''),
  showClientName: z.boolean().optional().default(true),
  consultant: z.string().trim().max(160).optional().default(''),
  location: z.string().trim().min(2).max(180),
  country: z.string().trim().min(2).max(80).optional().default('Sri Lanka'),
  buildingAreaSqFt: z.number().nonnegative().nullable().optional(),
  areaDisplay: z.string().trim().max(80).optional().default(''),
  storeys: z.number().int().positive().max(100).nullable().optional(),
  projectState: z.enum(PROJECT_STATE_LIST).default('completed'),
  projectDate: z.string().trim().max(80).optional().default(''),
  commencementDate: z.string().trim().max(40).optional().default(''),
  completionDate: z.string().trim().max(40).optional().default(''),
  durationMonths: z.number().positive().max(240).nullable().optional(),
  contractValueLKR: z.number().nonnegative().nullable().optional(),
  showContractValue: z.boolean().optional().default(false),
  overview: z.string().trim().min(10).max(5000),
  scope: z.array(z.string().trim().min(2).max(300)).optional().default([]),
  engineeringDetails: z
    .object({
      structuralSystem: z.string().trim().max(300).optional().default(''),
      span: z.string().trim().max(120).optional().default(''),
      cladding: z.string().trim().max(300).optional().default(''),
      foundation: z.string().trim().max(300).optional().default(''),
      notes: z.string().trim().max(2000).optional().default(''),
    })
    .optional(),
  coverMedia: objectIdSchema.nullable().optional(),
  gallery: z.array(objectIdSchema).optional().default([]),
  videos: z.array(objectIdSchema).optional().default([]),
  beforeAfterPairs: z
    .array(
      z.object({
        label: z.string().trim().max(120),
        beforeMedia: objectIdSchema,
        afterMedia: objectIdSchema,
      })
    )
    .optional()
    .default([]),
  sourceReferences: z.array(z.string().trim().max(400)).optional().default([]),
  featured: z.boolean().optional().default(false),
  displayOrder: z.number().int().min(0).optional().default(100),
  status: z.enum(CONTENT_STATUS_LIST).optional().default('draft'),
  seo: seoMetaSchema,
});

export const companyWriteSchema = z.object({
  name: z.string().trim().min(2).max(160),
  legalName: z.string().trim().max(180).optional().default(''),
  alternateNames: z.array(z.string().trim().max(160)).optional().default([]),
  slug: z.string().trim().regex(slugRegex).max(120),
  tagline: z.string().trim().max(240).optional().default(''),
  themeKey: z.enum(['rds-corporate', 'avelora-luxury']).default('rds-corporate'),
  shortDescription: z.string().trim().max(500).optional().default(''),
  overview: z.string().trim().max(5000).optional().default(''),
  vision: z.string().trim().max(1000).optional().default(''),
  mission: z.string().trim().max(1000).optional().default(''),
  coreValues: z.array(z.string().trim().max(120)).optional().default([]),
  contact: z
    .object({
      address: z.string().trim().max(300).optional().default(''),
      phones: z.array(z.string().trim().max(40)).optional().default([]),
      email: z.string().trim().email().or(z.literal('')).optional().default(''),
    })
    .optional(),
  registration: z
    .object({
      companyNumber: z.string().trim().max(80).optional().default(''),
      taxNumber: z.string().trim().max(80).optional().default(''),
      bankingPartners: z.array(z.string().trim().max(120)).optional().default([]),
    })
    .optional(),
  logo: objectIdSchema.nullable().optional(),
  heroMedia: objectIdSchema.nullable().optional(),
  displayOrder: z.number().int().min(0).optional().default(10),
  status: z.enum(CONTENT_STATUS_LIST).optional().default('published'),
  seo: seoMetaSchema,
});

export const serviceWriteSchema = z.object({
  companyId: objectIdSchema,
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().regex(slugRegex).max(160),
  category: z.string().trim().max(100).optional().default(''),
  pillarNumber: z.number().int().min(1).max(20).nullable().optional(),
  summary: z.string().trim().min(5).max(600),
  description: z.string().trim().max(6000).optional().default(''),
  applications: z.string().trim().max(1000).optional().default(''),
  scope: z.string().trim().max(2000).optional().default(''),
  materials: z.string().trim().max(1000).optional().default(''),
  accessories: z.string().trim().max(1000).optional().default(''),
  deliverables: z.array(z.string().trim().max(240)).optional().default([]),
  faqItems: z
    .array(
      z.object({
        question: z.string().trim().min(5).max(300),
        answer: z.string().trim().min(5).max(1500),
      })
    )
    .optional()
    .default([]),
  coverMedia: objectIdSchema.nullable().optional(),
  gallery: z.array(objectIdSchema).optional().default([]),
  featured: z.boolean().optional().default(false),
  displayOrder: z.number().int().min(0).optional().default(10),
  status: z.enum(CONTENT_STATUS_LIST).optional().default('published'),
  seo: seoMetaSchema,
});

export const insightWriteSchema = z.object({
  title: z.string().trim().min(5).max(200),
  slug: z.string().trim().regex(slugRegex).max(200).optional(),
  companyId: objectIdSchema,
  category: z.string().trim().min(2).max(80),
  excerpt: z.string().trim().min(10).max(600),
  content: z.string().trim().min(20).max(50000),
  coverMedia: objectIdSchema.nullable().optional(),
  tags: z.array(z.string().trim().max(50)).max(15).optional().default([]),
  faqItems: z
    .array(
      z.object({
        question: z.string().trim().min(5).max(300),
        answer: z.string().trim().min(5).max(1500),
      })
    )
    .optional()
    .default([]),
  readingTimeMinutes: z.number().int().min(1).max(60).optional().default(4),
  featured: z.boolean().optional().default(false),
  status: z.enum(CONTENT_STATUS_LIST).optional().default('draft'),
  seo: seoMetaSchema,
});

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
  search: z.string().trim().max(120).optional().default(''),
  sort: z.string().trim().max(60).optional().default(''),
});
