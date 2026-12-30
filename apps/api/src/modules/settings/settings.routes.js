import { Router } from 'express';
import { CONTENT_STATUSES, ENQUIRY_STATUSES } from '@rds/shared';
import {
  AuditLog,
  Company,
  Enquiry,
  Insight,
  Media,
  Project,
  Service,
  SiteSetting,
} from '../../models/index.js';
import { requireAuth, requirePermission, verifyCsrf } from '../../middleware/auth.js';
import { asyncHandler, sendSuccess } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const settings = await SiteSetting.findOne({ key: 'global' })
      .populate('heroConfig.heroMedia')
      .lean();
    return sendSuccess(res, settings || {});
  })
);

router.put(
  '/',
  requireAuth,
  verifyCsrf,
  requirePermission('settings:write'),
  asyncHandler(async (req, res) => {
    const updated = await SiteSetting.findOneAndUpdate(
      { key: 'global' },
      { $set: { ...req.body, key: 'global' } },
      { upsert: true, returnDocument: 'after' }
    );
    await recordAuditLog({
      req,
      action: 'settings.update',
      resourceType: 'SiteSetting',
      resourceId: updated._id,
      summary: 'Updated global website settings',
    });
    return sendSuccess(res, updated);
  })
);

router.get(
  '/dashboard',
  requireAuth,
  requirePermission('dashboard:read'),
  asyncHandler(async (_req, res) => {
    const [
      companiesCount,
      publishedProjectsCount,
      draftProjectsCount,
      servicesCount,
      mediaCount,
      publishedInsightsCount,
      totalEnquiriesCount,
      newEnquiriesCount,
      recentEnquiries,
      recentAuditLogs,
    ] = await Promise.all([
      Company.countDocuments({ status: CONTENT_STATUSES.PUBLISHED }),
      Project.countDocuments({ status: CONTENT_STATUSES.PUBLISHED }),
      Project.countDocuments({ status: CONTENT_STATUSES.DRAFT }),
      Service.countDocuments({ status: CONTENT_STATUSES.PUBLISHED }),
      Media.countDocuments({}),
      Insight.countDocuments({ status: CONTENT_STATUSES.PUBLISHED }),
      Enquiry.countDocuments({}),
      Enquiry.countDocuments({ status: ENQUIRY_STATUSES.NEW }),
      Enquiry.find({})
        .select('referenceCode fullName companyName businessUnitSlug serviceCategory status createdAt')
        .sort({ createdAt: -1 })
        .limit(6)
        .lean(),
      AuditLog.find({}).sort({ createdAt: -1 }).limit(8).lean(),
    ]);

    return sendSuccess(res, {
      metrics: {
        companiesCount,
        publishedProjectsCount,
        draftProjectsCount,
        servicesCount,
        mediaCount,
        publishedInsightsCount,
        totalEnquiriesCount,
        newEnquiriesCount,
      },
      recentEnquiries,
      recentAuditLogs,
    });
  })
);

export default router;
