import { Router } from 'express';
import { CONTENT_STATUSES, insightWriteSchema, slugify } from '@rds/shared';
import { Company, Insight } from '../../models/index.js';
import { optionalAuth, requireAuth, requirePermission, verifyCsrf } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { AppError, asyncHandler, sendCreated, sendSuccess } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';
import { buildPaginationMeta, parsePagination } from '../../utils/pagination.js';
import { escapeRegex } from '../../utils/sanitize.js';

const router = Router();

router.get(
  '/',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query, 10, 50);
    const includeAll = Boolean(req.user && req.query.includeAll === 'true');
    const filter = includeAll ? {} : { status: CONTENT_STATUSES.PUBLISHED };

    if (req.query.category) filter.category = String(req.query.category);
    if (req.query.companySlug) {
      const company = await Company.findOne({ slug: String(req.query.companySlug) }).select('_id');
      if (!company) return sendSuccess(res, [], buildPaginationMeta({ page, limit, total: 0 }));
      filter.companyId = company._id;
    }
    if (req.query.search) {
      const rx = new RegExp(escapeRegex(String(req.query.search)), 'i');
      filter.$or = [{ title: rx }, { excerpt: rx }, { tags: rx }];
    }

    const [items, total] = await Promise.all([
      Insight.find(filter)
        .populate('companyId', 'name slug themeKey')
        .populate('coverMedia')
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Insight.countDocuments(filter),
    ]);

    return sendSuccess(res, items, buildPaginationMeta({ page, limit, total }));
  })
);

router.get(
  '/:slug',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const includeAll = Boolean(req.user && req.query.preview === 'true');
    const post = await Insight.findOne({
      slug: req.params.slug,
      ...(includeAll ? {} : { status: CONTENT_STATUSES.PUBLISHED }),
    })
      .populate('companyId', 'name slug themeKey')
      .populate('coverMedia')
      .lean();
    if (!post) throw new AppError('Insight article not found.', 404, 'INSIGHT_NOT_FOUND');
    return sendSuccess(res, post);
  })
);

router.post(
  '/',
  requireAuth,
  verifyCsrf,
  requirePermission('insights:write'),
  validate({ body: insightWriteSchema }),
  asyncHandler(async (req, res) => {
    const slug = req.body.slug || slugify(req.body.title);
    const created = await Insight.create({
      ...req.body,
      slug,
      authorId: req.user._id,
      authorName: req.user.name,
      publishedAt: req.body.status === CONTENT_STATUSES.PUBLISHED ? new Date() : null,
    });
    await recordAuditLog({
      req,
      action: 'insight.create',
      resourceType: 'Insight',
      resourceId: created._id,
      summary: `Created insight "${created.title}"`,
    });
    return sendCreated(res, created);
  })
);

router.put(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('insights:write'),
  validate({ body: insightWriteSchema.partial() }),
  asyncHandler(async (req, res) => {
    const existing = await Insight.findById(req.params.id);
    if (!existing) throw new AppError('Insight article not found.', 404, 'NOT_FOUND');
    Object.assign(existing, req.body);
    if (existing.status === CONTENT_STATUSES.PUBLISHED && !existing.publishedAt) {
      existing.publishedAt = new Date();
    }
    await existing.save();
    await recordAuditLog({
      req,
      action: 'insight.update',
      resourceType: 'Insight',
      resourceId: existing._id,
      summary: `Updated insight "${existing.title}"`,
    });
    return sendSuccess(res, existing);
  })
);

router.delete(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('insights:write'),
  asyncHandler(async (req, res) => {
    const existing = await Insight.findById(req.params.id);
    if (!existing) throw new AppError('Insight article not found.', 404, 'NOT_FOUND');
    existing.status = CONTENT_STATUSES.ARCHIVED;
    await existing.save();
    await recordAuditLog({
      req,
      action: 'insight.archive',
      resourceType: 'Insight',
      resourceId: existing._id,
      summary: `Archived insight "${existing.title}"`,
    });
    return sendSuccess(res, { archived: true, id: existing._id });
  })
);

export default router;
