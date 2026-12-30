import { Router } from 'express';
import { CONTENT_STATUSES, companyWriteSchema } from '@rds/shared';
import { Company, Project, Service } from '../../models/index.js';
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
    const companies = await Company.find(filter)
      .populate('logo heroMedia')
      .sort({ displayOrder: 1, name: 1 })
      .lean();
    return sendSuccess(res, companies);
  })
);

router.get(
  '/:slug',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const includeAll = Boolean(req.user && req.query.includeAll === 'true');
    const company = await Company.findOne({
      slug: req.params.slug,
      ...(includeAll ? {} : { status: CONTENT_STATUSES.PUBLISHED }),
    })
      .populate('logo heroMedia')
      .lean();

    if (!company) {
      throw new AppError('Business unit not found.', 404, 'COMPANY_NOT_FOUND');
    }

    const [services, featuredProjects] = await Promise.all([
      Service.find({ companyId: company._id, status: CONTENT_STATUSES.PUBLISHED })
        .populate('coverMedia')
        .sort({ displayOrder: 1 })
        .lean(),
      Project.find({ companyId: company._id, status: CONTENT_STATUSES.PUBLISHED })
        .populate('categoryIds coverMedia')
        .sort({ featured: -1, displayOrder: 1 })
        .limit(6)
        .lean(),
    ]);

    return sendSuccess(res, { ...company, services, featuredProjects });
  })
);

router.post(
  '/',
  requireAuth,
  verifyCsrf,
  requirePermission('companies:write'),
  validate({ body: companyWriteSchema }),
  asyncHandler(async (req, res) => {
    const created = await Company.create(req.body);
    await recordAuditLog({
      req,
      action: 'company.create',
      resourceType: 'Company',
      resourceId: created._id,
      summary: `Created business unit ${created.name}`,
      after: { slug: created.slug, name: created.name },
    });
    return sendCreated(res, created);
  })
);

router.put(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('companies:write'),
  validate({ body: companyWriteSchema.partial() }),
  asyncHandler(async (req, res) => {
    const existing = await Company.findById(req.params.id);
    if (!existing) throw new AppError('Company not found.', 404, 'NOT_FOUND');
    const before = { name: existing.name, status: existing.status };
    Object.assign(existing, req.body);
    await existing.save();
    await recordAuditLog({
      req,
      action: 'company.update',
      resourceType: 'Company',
      resourceId: existing._id,
      summary: `Updated business unit ${existing.name}`,
      before,
      after: { name: existing.name, status: existing.status },
    });
    return sendSuccess(res, existing);
  })
);

export default router;
