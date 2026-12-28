import crypto from "node:crypto";
import {
  paginationQuerySchema,
  publicationStatusSchema,
  seoMetadataSchema,
  slugSchema,
  userRoleSchema,
} from "@rds/validation";
import { Router, type NextFunction, type Request, type Response } from "express";
import type { Model } from "mongoose";
import { z, type ZodType } from "zod";
import { requirePermission, requireRoles } from "../../middleware/auth.js";
import { AppError } from "../../middleware/error-handler.js";
import { validateRequest } from "../../middleware/validate.js";
import {
  ArticleModel,
  BusinessModel,
  ClientModel,
  CorePillarModel,
  CoreValueModel,
  DownloadModel,
  EquipmentModel,
  ExperienceStatModel,
  FacilityModel,
  IndustryModel,
  NavigationModel,
  PageModel,
  ProjectModel,
  ProjectUpdateModel,
  RedirectModel,
  ServiceModel,
  SiteSettingsModel,
  TeamMemberModel,
  UserModel,
} from "../../models/index.js";
import { recordAuditLog } from "../../utils/audit.js";
import { triggerWebRevalidation } from "../../utils/revalidate.js";
import { hashPassword } from "../auth/auth.service.js";
import { objectIdSchema } from "./admin.validators.js";

const idParamSchema = z.object({ id: objectIdSchema });

interface CrudConfig {
  path: string;
  entityType: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  model: Model<any>;
  readPermission: string;
  writePermission: string;
  createSchema: ZodType;
  updateSchema: ZodType;
  revalidatePaths?: string[];
}

function registerCrudResource(router: Router, cfg: CrudConfig): void {
  router.get(
    cfg.path,
    requirePermission(cfg.readPermission),
    validateRequest({ query: paginationQuerySchema }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { page, limit } = res.locals.query as { page: number; limit: number };
        const skip = (page - 1) * limit;
        const [items, total] = await Promise.all([
          cfg.model.find().sort({ displayOrder: 1, updatedAt: -1 }).skip(skip).limit(limit).lean(),
          cfg.model.countDocuments(),
        ]);
        res.status(200).json({
          success: true,
          data: items,
          pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
          requestId: req.requestId,
        });
      } catch (err) {
        next(err);
      }
    }
  );

  router.post(
    cfg.path,
    requirePermission(cfg.writePermission),
    validateRequest({ body: cfg.createSchema }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const created = await cfg.model.create(req.body);
        await recordAuditLog({
          req,
          action: `${cfg.entityType}.create`,
          entityType: cfg.entityType,
          entityId: String(created._id),
        });
        if (cfg.revalidatePaths?.length) {
          await triggerWebRevalidation(cfg.revalidatePaths);
        }
        res.status(201).json({ success: true, data: created, requestId: req.requestId });
      } catch (err) {
        next(err);
      }
    }
  );

  router.patch(
    `${cfg.path}/:id`,
    requirePermission(cfg.writePermission),
    validateRequest({ params: idParamSchema, body: cfg.updateSchema }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { id } = res.locals.params as { id: string };
        const updated = await cfg.model.findByIdAndUpdate(id, req.body, {
          returnDocument: "after",
          runValidators: true,
        });
        if (!updated) {
          throw new AppError(404, "NOT_FOUND", `${cfg.entityType} not found`);
        }
        await recordAuditLog({
          req,
          action: `${cfg.entityType}.update`,
          entityType: cfg.entityType,
          entityId: id,
        });
        if (cfg.revalidatePaths?.length) {
          await triggerWebRevalidation(cfg.revalidatePaths);
        }
        res.status(200).json({ success: true, data: updated, requestId: req.requestId });
      } catch (err) {
        next(err);
      }
    }
  );

  router.delete(
    `${cfg.path}/:id`,
    requirePermission(cfg.writePermission),
    validateRequest({ params: idParamSchema }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { id } = res.locals.params as { id: string };
        const deleted = await cfg.model.findByIdAndDelete(id);
        if (!deleted) {
          throw new AppError(404, "NOT_FOUND", `${cfg.entityType} not found`);
        }
        await recordAuditLog({
          req,
          action: `${cfg.entityType}.delete`,
          entityType: cfg.entityType,
          entityId: id,
        });
        if (cfg.revalidatePaths?.length) {
          await triggerWebRevalidation(cfg.revalidatePaths);
        }
        res.status(200).json({ success: true, data: { deleted: true }, requestId: req.requestId });
      } catch (err) {
        next(err);
      }
    }
  );
}

const businessSchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  tagline: z.string().trim().max(200).optional(),
  description: z.string().trim().min(10).max(1000),
  fullDescription: z.string().trim().optional(),
  brandTheme: z.enum(["rds-core", "rds-roofing", "rds-heavy", "avelora-warm"]).default("rds-core"),
  displayOrder: z.number().int().default(0),
  publicationStatus: publicationStatusSchema.default("published"),
  seo: seoMetadataSchema.optional(),
});

const pillarSchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  pillarNumber: z.string().trim().min(1).max(10),
  shortDescription: z.string().trim().min(10).max(500),
  fullDescription: z.string().trim().min(10),
  capabilities: z.array(z.string().trim().min(1).max(200)).default([]),
  themeVariant: z.enum(["rds-dark", "rds-light", "avelora-warm"]).default("rds-dark"),
  layoutVariant: z.string().trim().default("standard"),
  displayOrder: z.number().int().default(0),
  publicationStatus: publicationStatusSchema.default("published"),
  seo: seoMetadataSchema.optional(),
});

const serviceSchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  category: z.string().trim().min(2).max(100),
  summary: z.string().trim().min(5).max(500),
  scope: z.string().trim().optional(),
  applications: z.string().trim().optional(),
  displayOrder: z.number().int().default(0),
  publicationStatus: publicationStatusSchema.default("published"),
});

const industrySchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: slugSchema,
  description: z.string().trim().min(5).max(600),
  displayOrder: z.number().int().default(0),
  publicationStatus: publicationStatusSchema.default("published"),
});

const clientSchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  sector: z.string().trim().max(120).optional(),
  website: z.string().url().optional().or(z.literal("")),
  approvedForPublicDisplay: z.boolean().default(false),
  displayOrder: z.number().int().default(0),
});

const coreValueSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: slugSchema,
  description: z.string().trim().min(5).max(500),
  displayOrder: z.number().int().default(0),
  publicationStatus: publicationStatusSchema.default("published"),
});

const leadershipSchema = z.object({
  fullName: z.string().trim().min(2).max(140),
  title: z.string().trim().min(2).max(120),
  division: z.string().trim().max(120).optional(),
  bio: z.string().trim().optional(),
  message: z.string().trim().optional(),
  isLeadership: z.boolean().default(true),
  displayOrder: z.number().int().default(0),
  publicationStatus: publicationStatusSchema.default("published"),
});

const facilitySchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  address: z.string().trim().min(5).max(240),
  areaSqFt: z.number().nonnegative().optional(),
  description: z.string().trim().min(5),
  processes: z.array(z.string().trim().min(1)).default([]),
  publicationStatus: publicationStatusSchema.default("published"),
});

const equipmentSchema = z.object({
  name: z.string().trim().min(2).max(160),
  category: z.enum(["workshop", "site_lifting", "transport", "erection"]),
  description: z.string().trim().optional(),
  publicationStatus: publicationStatusSchema.default("published"),
});

const articleSchema = z.object({
  title: z.string().trim().min(3).max(200),
  slug: slugSchema,
  excerpt: z.string().trim().min(10).max(500),
  content: z.string().trim().min(20),
  category: z.string().trim().min(2).max(80),
  tags: z.array(z.string().trim().min(1)).default([]),
  publishedAt: z.coerce.date().optional(),
  publicationStatus: publicationStatusSchema.default("draft"),
  seo: seoMetadataSchema.optional(),
});

const downloadSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: slugSchema,
  description: z.string().trim().min(5).max(400),
  category: z.string().trim().min(2).max(80),
  fileUrl: z.string().url().optional(),
  version: z.string().trim().max(40).optional(),
  publicationStatus: publicationStatusSchema.default("draft"),
});

const redirectSchema = z.object({
  sourcePath: z.string().trim().startsWith("/"),
  destinationPath: z.string().trim().startsWith("/"),
  statusCode: z.union([z.literal(301), z.literal(308)]).default(301),
  isActive: z.boolean().default(true),
});

const siteSettingsUpdateSchema = z.object({
  companyName: z.string().trim().min(2).max(180).optional(),
  groupName: z.string().trim().min(2).max(180).optional(),
  registeredOffice: z.string().trim().min(5).max(300).optional(),
  workshopAddress: z.string().trim().min(5).max(300).optional(),
  phone: z.string().trim().min(7).max(40).optional(),
  email: z.string().trim().email().optional(),
  socialLinks: z.record(z.string(), z.string()).optional(),
  defaultSeoTitle: z.string().trim().max(120).optional(),
  defaultSeoDescription: z.string().trim().max(320).optional(),
});

const createUserSchema = z.object({
  email: z.string().trim().email().max(180),
  fullName: z.string().trim().min(2).max(120),
  password: z.string().min(10).max(128),
  role: userRoleSchema,
  assignedBusinessIds: z.array(objectIdSchema).default([]),
  assignedProjectIds: z.array(objectIdSchema).default([]),
  isActive: z.boolean().default(true),
});

const updateUserSchema = z.object({
  fullName: z.string().trim().min(2).max(120).optional(),
  role: userRoleSchema.optional(),
  assignedBusinessIds: z.array(objectIdSchema).optional(),
  assignedProjectIds: z.array(objectIdSchema).optional(),
  isActive: z.boolean().optional(),
});

export const adminCmsRouter = Router();

// List endpoints for stats, pages, project updates, navigation, settings
adminCmsRouter.get("/experience-stats", async (req, res, next) => {
  try {
    const items = await ExperienceStatModel.find().sort({ displayOrder: 1 }).lean();
    res.status(200).json({ success: true, data: items, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.get("/pages", async (req, res, next) => {
  try {
    const items = await PageModel.find().sort({ updatedAt: -1 }).lean();
    res.status(200).json({ success: true, data: items, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.get(
  "/projects/:id/updates",
  requirePermission("projects:read"),
  validateRequest({ params: idParamSchema }),
  async (req, res, next) => {
    try {
      const { id } = res.locals.params as { id: string };
      const items = await ProjectUpdateModel.find({ projectId: id }).sort({ date: -1 }).lean();
      res.status(200).json({ success: true, data: items, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminCmsRouter.post(
  "/projects/:id/duplicate",
  requirePermission("projects:write"),
  validateRequest({ params: idParamSchema }),
  async (req, res, next) => {
    try {
      const { id } = res.locals.params as { id: string };
      const source = await ProjectModel.findById(id).lean();
      if (!source) {
        throw new AppError(404, "NOT_FOUND", "Project not found");
      }
      const suffix = crypto.randomBytes(3).toString("hex");
      const copyData: Record<string, unknown> = { ...source };
      delete copyData._id;
      delete copyData.createdAt;
      delete copyData.updatedAt;
      delete copyData.__v;
      copyData.title = `${source.title} (Draft Copy)`;
      copyData.slug = `${source.slug}-copy-${suffix}`;
      copyData.publicationStatus = "draft";
      copyData.featured = false;
      copyData.createdBy = req.authUser?.id;
      copyData.updatedBy = req.authUser?.id;

      const duplicated = await ProjectModel.create(copyData);
      await recordAuditLog({
        req,
        action: "project.duplicate",
        entityType: "project",
        entityId: duplicated.id,
        metadata: { sourceId: id },
      });
      res.status(201).json({ success: true, data: duplicated, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminCmsRouter.get("/navigation", async (req, res, next) => {
  try {
    const items = await NavigationModel.find().lean();
    res.status(200).json({ success: true, data: items, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.get("/site-settings", async (req, res, next) => {
  try {
    const settings = await SiteSettingsModel.findOne({ key: "global" }).lean();
    res.status(200).json({ success: true, data: settings, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.patch(
  "/site-settings",
  requireRoles("super_admin", "group_admin"),
  validateRequest({ body: siteSettingsUpdateSchema }),
  async (req, res, next) => {
    try {
      const updated = await SiteSettingsModel.findOneAndUpdate({ key: "global" }, req.body, {
        returnDocument: "after",
        runValidators: true,
      });
      await recordAuditLog({
        req,
        action: "siteSettings.update",
        entityType: "siteSettings",
        entityId: "global",
      });
      await triggerWebRevalidation(["/", "/contact", "/about"]);
      res.status(200).json({ success: true, data: updated, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

// Super-admin user management
adminCmsRouter.get("/users", requireRoles("super_admin"), async (req, res, next) => {
  try {
    const users = await UserModel.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, data: users, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.post(
  "/users",
  requireRoles("super_admin"),
  validateRequest({ body: createUserSchema }),
  async (req, res, next) => {
    try {
      const body = req.body as z.infer<typeof createUserSchema>;
      const passwordHash = await hashPassword(body.password);
      const user = await UserModel.create({
        email: body.email.toLowerCase(),
        fullName: body.fullName,
        passwordHash,
        role: body.role,
        assignedBusinessIds: body.assignedBusinessIds,
        assignedProjectIds: body.assignedProjectIds,
        isActive: body.isActive,
      });
      await recordAuditLog({
        req,
        action: "user.create",
        entityType: "user",
        entityId: user.id,
        metadata: { role: user.role },
      });
      res.status(201).json({
        success: true,
        data: { id: user.id, email: user.email, fullName: user.fullName, role: user.role, isActive: user.isActive },
        requestId: req.requestId,
      });
    } catch (err) {
      next(err);
    }
  }
);

adminCmsRouter.patch(
  "/users/:id",
  requireRoles("super_admin"),
  validateRequest({ params: idParamSchema, body: updateUserSchema }),
  async (req, res, next) => {
    try {
      const { id } = res.locals.params as { id: string };
      const updated = await UserModel.findByIdAndUpdate(id, req.body, {
        returnDocument: "after",
        runValidators: true,
      }).lean();
      if (!updated) {
        throw new AppError(404, "NOT_FOUND", "User not found");
      }
      await recordAuditLog({
        req,
        action: "user.update",
        entityType: "user",
        entityId: id,
      });
      res.status(200).json({ success: true, data: updated, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

// Register standardized CRUD for all remaining CMS collections
registerCrudResource(adminCmsRouter, {
  path: "/businesses",
  entityType: "business",
  model: BusinessModel,
  readPermission: "projects:read",
  writePermission: "businesses:write",
  createSchema: businessSchema,
  updateSchema: businessSchema.partial(),
  revalidatePaths: ["/", "/businesses"],
});

registerCrudResource(adminCmsRouter, {
  path: "/core-pillars",
  entityType: "corePillar",
  model: CorePillarModel,
  readPermission: "projects:read",
  writePermission: "pillars:write",
  createSchema: pillarSchema,
  updateSchema: pillarSchema.partial(),
  revalidatePaths: ["/", "/core-pillars"],
});

registerCrudResource(adminCmsRouter, {
  path: "/services",
  entityType: "service",
  model: ServiceModel,
  readPermission: "projects:read",
  writePermission: "pillars:write",
  createSchema: serviceSchema,
  updateSchema: serviceSchema.partial(),
  revalidatePaths: ["/core-pillars"],
});

registerCrudResource(adminCmsRouter, {
  path: "/industries",
  entityType: "industry",
  model: IndustryModel,
  readPermission: "projects:read",
  writePermission: "pillars:write",
  createSchema: industrySchema,
  updateSchema: industrySchema.partial(),
  revalidatePaths: ["/", "/industries"],
});

registerCrudResource(adminCmsRouter, {
  path: "/clients",
  entityType: "client",
  model: ClientModel,
  readPermission: "projects:read",
  writePermission: "projects:write",
  createSchema: clientSchema,
  updateSchema: clientSchema.partial(),
  revalidatePaths: ["/", "/experience"],
});

registerCrudResource(adminCmsRouter, {
  path: "/core-values",
  entityType: "coreValue",
  model: CoreValueModel,
  readPermission: "projects:read",
  writePermission: "pages:write",
  createSchema: coreValueSchema,
  updateSchema: coreValueSchema.partial(),
  revalidatePaths: ["/", "/about/core-values"],
});

registerCrudResource(adminCmsRouter, {
  path: "/leadership",
  entityType: "teamMember",
  model: TeamMemberModel,
  readPermission: "projects:read",
  writePermission: "pages:write",
  createSchema: leadershipSchema,
  updateSchema: leadershipSchema.partial(),
  revalidatePaths: ["/about/leadership"],
});

registerCrudResource(adminCmsRouter, {
  path: "/facilities",
  entityType: "facility",
  model: FacilityModel,
  readPermission: "projects:read",
  writePermission: "pages:write",
  createSchema: facilitySchema,
  updateSchema: facilitySchema.partial(),
  revalidatePaths: ["/", "/facilities"],
});

registerCrudResource(adminCmsRouter, {
  path: "/equipment",
  entityType: "equipment",
  model: EquipmentModel,
  readPermission: "projects:read",
  writePermission: "pages:write",
  createSchema: equipmentSchema,
  updateSchema: equipmentSchema.partial(),
  revalidatePaths: ["/", "/facilities"],
});

registerCrudResource(adminCmsRouter, {
  path: "/articles",
  entityType: "article",
  model: ArticleModel,
  readPermission: "projects:read",
  writePermission: "articles:write",
  createSchema: articleSchema,
  updateSchema: articleSchema.partial(),
  revalidatePaths: ["/", "/insights"],
});

registerCrudResource(adminCmsRouter, {
  path: "/downloads",
  entityType: "download",
  model: DownloadModel,
  readPermission: "projects:read",
  writePermission: "articles:write",
  createSchema: downloadSchema,
  updateSchema: downloadSchema.partial(),
  revalidatePaths: ["/downloads"],
});

registerCrudResource(adminCmsRouter, {
  path: "/redirects",
  entityType: "redirect",
  model: RedirectModel,
  readPermission: "seo:write",
  writePermission: "seo:write",
  createSchema: redirectSchema,
  updateSchema: redirectSchema.partial(),
});
