import { Router } from 'express';
import { CONTENT_STATUSES, projectWriteSchema } from '@rds/shared';
import { Project, ProjectCategory } from '../../models/index.js';
import { optionalAuth, requireAuth, requirePermission, verifyCsrf } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { AppError, asyncHandler, sendCreated, sendSuccess } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';
import {
  createProject,
  getProjectBySlug,
  getProjectFiltersMeta,
  listProjects,
  updateProject,
} from './projects.service.js';

const router = Router();

router.get(
  '/categories',
  asyncHandler(async (_req, res) => {
    const categories = await ProjectCategory.find({ isActive: true })
      .sort({ displayOrder: 1, name: 1 })
      .lean();
    return sendSuccess(res, categories);
  })
);

router.get(
  '/filters',
  asyncHandler(async (_req, res) => {
    const facets = await getProjectFiltersMeta();
    return sendSuccess(res, facets);
  })
);

router.get(
  '/',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const isAdminView = Boolean(req.user && req.query.includeAll === 'true');
    const { items, meta } = await listProjects({ query: req.query, isAdminView });
    return sendSuccess(res, items, meta);
  })
);

router.get(
  '/:slug',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const isAdminView = Boolean(req.user && req.query.preview === 'true');
    const data = await getProjectBySlug({ slug: req.params.slug, isAdminView });
    return sendSuccess(res, data);
  })
);

router.post(
  '/',
  requireAuth,
  verifyCsrf,
  requirePermission('projects:write'),
  validate({ body: projectWriteSchema }),
  asyncHandler(async (req, res) => {
    if (req.body.status === CONTENT_STATUSES.PUBLISHED) {
      // Editors without publish permission are automatically saved as draft
      const canPublish = req.user.role === 'super_admin' || req.user.role === 'admin';
      if (!canPublish) {
        req.body.status = CONTENT_STATUSES.DRAFT;
      }
    }
    const created = await createProject({ payload: req.body, userId: req.user._id });
    await recordAuditLog({
      req,
      action: 'project.create',
      resourceType: 'Project',
      resourceId: created._id,
      summary: `Created project "${created.title}" (${created.status})`,
    });
    return sendCreated(res, created);
  })
);

router.put(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('projects:write'),
  validate({ body: projectWriteSchema.partial() }),
  asyncHandler(async (req, res) => {
    if (req.body.status === CONTENT_STATUSES.PUBLISHED) {
      const canPublish = req.user.role === 'super_admin' || req.user.role === 'admin';
      if (!canPublish) {
        throw new AppError('Only admins may publish projects.', 403, 'PUBLISH_FORBIDDEN');
      }
    }
    const updated = await updateProject({
      id: req.params.id,
      payload: req.body,
      userId: req.user._id,
    });
    await recordAuditLog({
      req,
      action: 'project.update',
      resourceType: 'Project',
      resourceId: updated._id,
      summary: `Updated project "${updated.title}" (${updated.status})`,
    });
    return sendSuccess(res, updated);
  })
);

router.delete(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('projects:write'),
  asyncHandler(async (req, res) => {
    const existing = await Project.findById(req.params.id);
    if (!existing) throw new AppError('Project not found.', 404, 'PROJECT_NOT_FOUND');

    const hardDelete = req.query.hard === 'true' && req.user.role === 'super_admin';
    if (hardDelete) {
      await existing.deleteOne();
      await recordAuditLog({
        req,
        action: 'project.delete',
        resourceType: 'Project',
        resourceId: existing._id,
        summary: `Permanently deleted project "${existing.title}"`,
      });
      return sendSuccess(res, { deleted: true, id: existing._id });
    }

    existing.status = CONTENT_STATUSES.ARCHIVED;
    existing.updatedBy = req.user._id;
    await existing.save();
    await recordAuditLog({
      req,
      action: 'project.archive',
      resourceType: 'Project',
      resourceId: existing._id,
      summary: `Archived project "${existing.title}"`,
    });
    return sendSuccess(res, { archived: true, id: existing._id });
  })
);

export default router;
