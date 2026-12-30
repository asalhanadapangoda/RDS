import { Router } from 'express';
import { CONTENT_STATUSES, serviceWriteSchema } from '@rds/shared';
import { Company, Service } from '../../models/index.js';
import { optionalAuth, requireAuth, requirePermission, verifyCsrf } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { AppError, asyncHandler, sendCreated, sendSuccess } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';

const router = Router();

router.get(
  '/',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const includeAll = Boolean(req.user && req.query.includeAll === 'true');
    const filter = includeAll ? {} : { status: CONTENT_STATUSES.PUBLISHED };

    if (req.query.companySlug) {
      const company = await Company.findOne({ slug: String(req.query.companySlug) }).select('_id');
      if (!company) return sendSuccess(res, []);
      filter.companyId = company._id;
    }
    if (req.query.pillarsOnly === 'true') {
      filter.pillarNumber = { $ne: null };
    }
    if (req.query.featured === 'true') {
      filter.featured = true;
    }

    const services = await Service.find(filter)
      .populate('companyId', 'name slug themeKey')
      .populate('coverMedia')
      .sort({ pillarNumber: 1, displayOrder: 1, title: 1 })
      .lean();

    return sendSuccess(res, services);
  })
);

router.get(
  '/:slug',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const includeAll = Boolean(req.user && req.query.includeAll === 'true');
    const service = await Service.findOne({
      slug: req.params.slug,
      ...(includeAll ? {} : { status: CONTENT_STATUSES.PUBLISHED }),
    })
      .populate('companyId', 'name slug themeKey contact')
      .populate('coverMedia gallery')
      .lean();

    if (!service) throw new AppError('Service not found.', 404, 'SERVICE_NOT_FOUND');
    return sendSuccess(res, service);
  })
);

router.post(
  '/',
  requireAuth,
  verifyCsrf,
  requirePermission('services:write'),
  validate({ body: serviceWriteSchema }),
  asyncHandler(async (req, res) => {
    const created = await Service.create(req.body);
    await recordAuditLog({
      req,
      action: 'service.create',
      resourceType: 'Service',
      resourceId: created._id,
      summary: `Created service ${created.title}`,
    });
    return sendCreated(res, created);
  })
);

router.put(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('services:write'),
  validate({ body: serviceWriteSchema.partial() }),
  asyncHandler(async (req, res) => {
    const existing = await Service.findById(req.params.id);
    if (!existing) throw new AppError('Service not found.', 404, 'NOT_FOUND');
    Object.assign(existing, req.body);
    await existing.save();
    await recordAuditLog({
      req,
      action: 'service.update',
      resourceType: 'Service',
      resourceId: existing._id,
      summary: `Updated service ${existing.title}`,
    });
    return sendSuccess(res, existing);
  })
);

router.delete(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('services:write'),
  asyncHandler(async (req, res) => {
    const existing = await Service.findById(req.params.id);
    if (!existing) throw new AppError('Service not found.', 404, 'NOT_FOUND');
    existing.status = CONTENT_STATUSES.ARCHIVED;
    await existing.save();
    await recordAuditLog({
      req,
      action: 'service.archive',
      resourceType: 'Service',
      resourceId: existing._id,
      summary: `Archived service ${existing.title}`,
    });
    return sendSuccess(res, { archived: true, id: existing._id });
  })
);

export default router;
