import { Router } from 'express';
import { CONTENT_STATUSES } from '@rds/shared';
import { Certification } from '../../models/index.js';
import { optionalAuth, requireAuth, requirePermission, verifyCsrf } from '../../middleware/auth.js';
import { AppError, asyncHandler, sendCreated, sendSuccess } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';

const router = Router();

router.get(
  '/',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const includeAll = Boolean(req.user && req.query.includeAll === 'true');
    const filter = includeAll ? {} : { status: CONTENT_STATUSES.PUBLISHED, verified: true };
    const items = await Certification.find(filter)
      .populate('companyId', 'name slug')
      .populate('documentMedia')
      .sort({ displayOrder: 1 })
      .lean();
    return sendSuccess(res, items);
  })
);

router.post(
  '/',
  requireAuth,
  verifyCsrf,
  requirePermission('certifications:write'),
  asyncHandler(async (req, res) => {
    const created = await Certification.create(req.body);
    await recordAuditLog({
      req,
      action: 'certification.create',
      resourceType: 'Certification',
      resourceId: created._id,
      summary: `Created credential ${created.title}`,
    });
    return sendCreated(res, created);
  })
);

router.put(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('certifications:write'),
  asyncHandler(async (req, res) => {
    const item = await Certification.findById(req.params.id);
    if (!item) throw new AppError('Certification not found.', 404, 'NOT_FOUND');
    Object.assign(item, req.body);
    await item.save();
    await recordAuditLog({
      req,
      action: 'certification.update',
      resourceType: 'Certification',
      resourceId: item._id,
      summary: `Updated credential ${item.title}`,
    });
    return sendSuccess(res, item);
  })
);

router.delete(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('certifications:write'),
  asyncHandler(async (req, res) => {
    const item = await Certification.findByIdAndDelete(req.params.id);
    if (!item) throw new AppError('Certification not found.', 404, 'NOT_FOUND');
    await recordAuditLog({
      req,
      action: 'certification.delete',
      resourceType: 'Certification',
      resourceId: item._id,
      summary: `Deleted credential ${item.title}`,
    });
    return sendSuccess(res, { deleted: true, id: item._id });
  })
);

export default router;
