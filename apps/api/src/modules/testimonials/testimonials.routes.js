import { Router } from 'express';
import { CONTENT_STATUSES } from '@rds/shared';
import { Testimonial } from '../../models/index.js';
import { optionalAuth, requireAuth, requirePermission, verifyCsrf } from '../../middleware/auth.js';
import { AppError, asyncHandler, sendCreated, sendSuccess } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';

const router = Router();

router.get(
  '/',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const includeAll = Boolean(req.user && req.query.includeAll === 'true');
    const filter = includeAll
      ? {}
      : {
          status: CONTENT_STATUSES.PUBLISHED,
          verified: true,
          approvedForPublic: true,
        };
    const items = await Testimonial.find(filter)
      .populate('companyId', 'name slug')
      .populate('projectId', 'title slug')
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();
    return sendSuccess(res, items);
  })
);

router.post(
  '/',
  requireAuth,
  verifyCsrf,
  requirePermission('testimonials:write'),
  asyncHandler(async (req, res) => {
    const created = await Testimonial.create(req.body);
    await recordAuditLog({
      req,
      action: 'testimonial.create',
      resourceType: 'Testimonial',
      resourceId: created._id,
      summary: `Created testimonial from ${created.clientOrganization}`,
    });
    return sendCreated(res, created);
  })
);

router.put(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('testimonials:write'),
  asyncHandler(async (req, res) => {
    const item = await Testimonial.findById(req.params.id);
    if (!item) throw new AppError('Testimonial not found.', 404, 'NOT_FOUND');
    Object.assign(item, req.body);
    await item.save();
    await recordAuditLog({
      req,
      action: 'testimonial.update',
      resourceType: 'Testimonial',
      resourceId: item._id,
      summary: `Updated testimonial from ${item.clientOrganization}`,
    });
    return sendSuccess(res, item);
  })
);

router.delete(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('testimonials:write'),
  asyncHandler(async (req, res) => {
    const item = await Testimonial.findByIdAndDelete(req.params.id);
    if (!item) throw new AppError('Testimonial not found.', 404, 'NOT_FOUND');
    await recordAuditLog({
      req,
      action: 'testimonial.delete',
      resourceType: 'Testimonial',
      resourceId: item._id,
      summary: `Deleted testimonial from ${item.clientOrganization}`,
    });
    return sendSuccess(res, { deleted: true, id: item._id });
  })
);

export default router;
