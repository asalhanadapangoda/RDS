import { Router } from 'express';
import { AuditLog } from '../../models/index.js';
import { requireAuth, requirePermission } from '../../middleware/auth.js';
import { asyncHandler, sendSuccess } from '../../utils/apiResponse.js';
import { buildPaginationMeta, parsePagination } from '../../utils/pagination.js';

const router = Router();

router.get(
  '/',
  requireAuth,
  requirePermission('audit:read'),
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query, 30, 100);
    const filter = {};
    if (req.query.resourceType) filter.resourceType = String(req.query.resourceType);
    if (req.query.action) filter.action = String(req.query.action);

    const [items, total] = await Promise.all([
      AuditLog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      AuditLog.countDocuments(filter),
    ]);

    return sendSuccess(res, items, buildPaginationMeta({ page, limit, total }));
  })
);

export default router;
