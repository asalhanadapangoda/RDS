import { paginationQuerySchema } from "@rds/validation";
import { Router, type NextFunction, type Request, type Response } from "express";
import { z } from "zod";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validateRequest } from "../../middleware/validate.js";
import { adminCmsRouter } from "./admin-cms.routes.js";
import {
  createAdminProject,
  createAdminProjectUpdate,
  deleteAdminMedia,
  deleteAdminProject,
  getAdminDashboardSummary,
  listAdminInquiries,
  listAdminMedia,
  listAdminProjects,
  listAuditLogs,
  registerAdminMedia,
  signAdminMediaUpload,
  updateAdminExperienceStat,
  updateAdminInquiry,
  updateAdminProject,
  updateProjectPublicationStatus,
  upsertAdminPage,
} from "./admin.service.js";
import {
  adminListQuerySchema,
  adminProjectCreateSchema,
  adminProjectUpdateSchema,
  createProjectUpdateSchema,
  objectIdSchema,
  publicationTransitionSchema,
  registerMediaSchema,
  signMediaSchema,
  updateInquirySchema,
  updateStatSchema,
  upsertPageSchema,
} from "./admin.validators.js";

const idParamSchema = z.object({ id: objectIdSchema });
const projectIdParamSchema = z.object({ projectId: objectIdSchema });

export const adminRouter = Router();

adminRouter.use(requireAuth);
adminRouter.use(adminCmsRouter);

adminRouter.get("/dashboard", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getAdminDashboardSummary();
    res.status(200).json({ success: true, data, requestId: req.requestId });
  } catch (err) {
    next(err);
  }
});

adminRouter.get(
  "/projects",
  requirePermission("projects:read"),
  validateRequest({ query: adminListQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = res.locals.query as z.infer<typeof adminListQuerySchema>;
      const { items, total } = await listAdminProjects(req.authUser!, query);
      res.status(200).json({
        success: true,
        data: items,
        pagination: {
          page: query.page,
          limit: query.limit,
          total,
          totalPages: Math.max(1, Math.ceil(total / query.limit)),
        },
        requestId: req.requestId,
      });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.post(
  "/projects",
  requirePermission("projects:write"),
  validateRequest({ body: adminProjectCreateSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await createAdminProject(req, req.body);
      res.status(201).json({ success: true, data, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.patch(
  "/projects/:id",
  requirePermission("projects:write"),
  validateRequest({ params: idParamSchema, body: adminProjectUpdateSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = res.locals.params as { id: string };
      const data = await updateAdminProject(req, id, req.body);
      res.status(200).json({ success: true, data, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.patch(
  "/projects/:id/publication",
  requirePermission("projects:publish"),
  validateRequest({ params: idParamSchema, body: publicationTransitionSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = res.locals.params as { id: string };
      const { publicationStatus } = req.body as z.infer<typeof publicationTransitionSchema>;
      const data = await updateProjectPublicationStatus(req, id, publicationStatus);
      res.status(200).json({ success: true, data, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.delete(
  "/projects/:id",
  requirePermission("projects:delete"),
  validateRequest({ params: idParamSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = res.locals.params as { id: string };
      await deleteAdminProject(req, id);
      res.status(200).json({ success: true, data: { deleted: true }, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.post(
  "/projects/:projectId/updates",
  requirePermission("projectUpdates:write"),
  validateRequest({ params: projectIdParamSchema, body: createProjectUpdateSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { projectId } = res.locals.params as { projectId: string };
      const data = await createAdminProjectUpdate(req, projectId, req.body);
      res.status(201).json({ success: true, data, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.post(
  "/media/sign",
  requirePermission("media:write"),
  validateRequest({ body: signMediaSchema }),
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const { folder } = req.body as z.infer<typeof signMediaSchema>;
      const data = signAdminMediaUpload(folder);
      res.status(200).json({ success: true, data, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.get(
  "/media",
  requirePermission("media:write"),
  validateRequest({ query: paginationQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page, limit } = res.locals.query as { page: number; limit: number };
      const { items, total } = await listAdminMedia(page, limit);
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

adminRouter.post(
  "/media",
  requirePermission("media:write"),
  validateRequest({ body: registerMediaSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await registerAdminMedia(req, req.body);
      res.status(201).json({ success: true, data, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.delete(
  "/media/:id",
  requirePermission("media:write"),
  validateRequest({ params: idParamSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = res.locals.params as { id: string };
      await deleteAdminMedia(req, id);
      res.status(200).json({ success: true, data: { deleted: true }, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.get(
  "/inquiries",
  requirePermission("inquiries:read"),
  validateRequest({ query: adminListQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page, limit, status } = res.locals.query as z.infer<typeof adminListQuerySchema>;
      const { items, total } = await listAdminInquiries(page, limit, status);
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

adminRouter.patch(
  "/inquiries/:id",
  requirePermission("inquiries:write"),
  validateRequest({ params: idParamSchema, body: updateInquirySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = res.locals.params as { id: string };
      const data = await updateAdminInquiry(req, id, req.body);
      res.status(200).json({ success: true, data, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.patch(
  "/experience-stats/:id",
  requirePermission("stats:write"),
  validateRequest({ params: idParamSchema, body: updateStatSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = res.locals.params as { id: string };
      const data = await updateAdminExperienceStat(req, id, req.body);
      res.status(200).json({ success: true, data, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.put(
  "/pages",
  requirePermission("pages:write"),
  validateRequest({ body: upsertPageSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await upsertAdminPage(req, req.body);
      res.status(200).json({ success: true, data, requestId: req.requestId });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.get(
  "/audit-logs",
  requirePermission("audit:read"),
  validateRequest({ query: paginationQuerySchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page, limit } = res.locals.query as { page: number; limit: number };
      const { items, total } = await listAuditLogs(page, limit);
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
