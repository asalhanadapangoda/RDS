import { Router } from 'express';
import { CONTENT_STATUSES } from '@rds/shared';
import { TeamMember } from '../../models/index.js';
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
    if (req.query.leadershipOnly === 'true') filter.isLeadership = true;

    const items = await TeamMember.find(filter)
      .populate('companyId', 'name slug')
      .populate('photo')
      .sort({ isLeadership: -1, displayOrder: 1, name: 1 })
      .lean();
    return sendSuccess(res, items);
  })
);

router.post(
  '/',
  requireAuth,
  verifyCsrf,
  requirePermission('team:write'),
  asyncHandler(async (req, res) => {
    const created = await TeamMember.create(req.body);
    await recordAuditLog({
      req,
      action: 'team.create',
      resourceType: 'TeamMember',
      resourceId: created._id,
      summary: `Added team member ${created.name}`,
    });
    return sendCreated(res, created);
  })
);

router.put(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('team:write'),
  asyncHandler(async (req, res) => {
    const item = await TeamMember.findById(req.params.id);
    if (!item) throw new AppError('Team member not found.', 404, 'NOT_FOUND');
    Object.assign(item, req.body);
    await item.save();
    await recordAuditLog({
      req,
      action: 'team.update',
      resourceType: 'TeamMember',
      resourceId: item._id,
      summary: `Updated team member ${item.name}`,
    });
    return sendSuccess(res, item);
  })
);

router.delete(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('team:write'),
  asyncHandler(async (req, res) => {
    const item = await TeamMember.findByIdAndDelete(req.params.id);
    if (!item) throw new AppError('Team member not found.', 404, 'NOT_FOUND');
    await recordAuditLog({
      req,
      action: 'team.delete',
      resourceType: 'TeamMember',
      resourceId: item._id,
      summary: `Deleted team member ${item.name}`,
    });
    return sendSuccess(res, { deleted: true, id: item._id });
  })
);

export default router;
