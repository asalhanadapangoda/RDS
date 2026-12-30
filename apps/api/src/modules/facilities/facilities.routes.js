import { Router } from 'express';
import { CONTENT_STATUSES } from '@rds/shared';
import { Facility, ProjectStage } from '../../models/index.js';
import { optionalAuth, requireAuth, requirePermission, verifyCsrf } from '../../middleware/auth.js';
import { AppError, asyncHandler, sendCreated, sendSuccess } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';

const router = Router();

router.get(
  '/',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const includeAll = Boolean(req.user && req.query.includeAll === 'true');
    const filter = includeAll ? {} : { status: CONTENT_STATUSES.PUBLISHED };
    if (req.query.type) filter.type = String(req.query.type);

    const facilities = await Facility.find(filter)
      .populate('companyId', 'name slug')
      .populate('gallery videos')
      .sort({ displayOrder: 1 })
      .lean();

    return sendSuccess(res, facilities);
  })
);

router.get(
  '/stages',
  asyncHandler(async (_req, res) => {
    const stages = await ProjectStage.find({ isActive: true })
      .populate('mediaId')
      .sort({ stageNumber: 1 })
      .lean();
    return sendSuccess(res, stages);
  })
);

router.post(
  '/',
  requireAuth,
  verifyCsrf,
  requirePermission('facilities:write'),
  asyncHandler(async (req, res) => {
    const created = await Facility.create(req.body);
    await recordAuditLog({
      req,
      action: 'facility.create',
      resourceType: 'Facility',
      resourceId: created._id,
      summary: `Created facility ${created.name}`,
    });
    return sendCreated(res, created);
  })
);

router.put(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('facilities:write'),
  asyncHandler(async (req, res) => {
    const existing = await Facility.findById(req.params.id);
    if (!existing) throw new AppError('Facility not found.', 404, 'NOT_FOUND');
    Object.assign(existing, req.body);
    await existing.save();
    await recordAuditLog({
      req,
      action: 'facility.update',
      resourceType: 'Facility',
      resourceId: existing._id,
      summary: `Updated facility ${existing.name}`,
    });
    return sendSuccess(res, existing);
  })
);

router.put(
  '/stages/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('facilities:write'),
  asyncHandler(async (req, res) => {
    const stage = await ProjectStage.findById(req.params.id);
    if (!stage) throw new AppError('Delivery stage not found.', 404, 'NOT_FOUND');
    Object.assign(stage, req.body);
    await stage.save();
    await recordAuditLog({
      req,
      action: 'projectStage.update',
      resourceType: 'ProjectStage',
      resourceId: stage._id,
      summary: `Updated stage #${stage.stageNumber}: ${stage.title}`,
    });
    return sendSuccess(res, stage);
  })
);

export default router;
