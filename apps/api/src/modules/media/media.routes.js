import { Router } from 'express';
import { z } from 'zod';
import {
  deleteCloudinaryAsset,
  generateSignedUploadParams,
  uploadBufferToCloudinary,
} from '../../config/cloudinary.js';
import { Media } from '../../models/index.js';
import { requireAuth, requirePermission, verifyCsrf } from '../../middleware/auth.js';
import { adminMediaUpload } from '../../middleware/upload.js';
import { validate } from '../../middleware/validate.js';
import { AppError, asyncHandler, sendCreated, sendSuccess } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';
import { buildPaginationMeta, parsePagination } from '../../utils/pagination.js';
import { escapeRegex } from '../../utils/sanitize.js';

const router = Router();

const signUploadSchema = z.object({
  folder: z.string().trim().max(120).optional().default('general'),
  resourceType: z.enum(['image', 'video', 'raw']).optional().default('image'),
});

const registerMediaSchema = z.object({
  publicId: z.string().trim().min(2).max(240),
  secureUrl: z.string().trim().url().max(600),
  resourceType: z.enum(['image', 'video', 'raw']).default('image'),
  folder: z.string().trim().max(160).optional().default('rds-group/general'),
  originalFilename: z.string().trim().max(240).optional().default(''),
  format: z.string().trim().max(20).optional().default(''),
  width: z.number().int().positive().nullable().optional(),
  height: z.number().int().positive().nullable().optional(),
  bytes: z.number().int().nonnegative().nullable().optional(),
  duration: z.number().nonnegative().nullable().optional(),
  altText: z.string().trim().max(240).optional().default(''),
  caption: z.string().trim().max(400).optional().default(''),
  companyId: z.string().nullable().optional(),
  tags: z.array(z.string().trim().max(60)).optional().default([]),
});

router.get(
  '/',
  requireAuth,
  requirePermission('media:read'),
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query, 24, 100);
    const filter = {};
    if (req.query.resourceType) filter.resourceType = String(req.query.resourceType);
    if (req.query.folder) filter.folder = new RegExp(escapeRegex(String(req.query.folder)), 'i');
    if (req.query.search) {
      const rx = new RegExp(escapeRegex(String(req.query.search)), 'i');
      filter.$or = [{ originalFilename: rx }, { altText: rx }, { tags: rx }, { publicId: rx }];
    }

    const [items, total] = await Promise.all([
      Media.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Media.countDocuments(filter),
    ]);

    return sendSuccess(res, items, buildPaginationMeta({ page, limit, total }));
  })
);

router.post(
  '/sign-upload',
  requireAuth,
  verifyCsrf,
  requirePermission('media:write'),
  validate({ body: signUploadSchema }),
  asyncHandler(async (req, res) => {
    const params = generateSignedUploadParams(req.body);
    return sendSuccess(res, params);
  })
);

router.post(
  '/register',
  requireAuth,
  verifyCsrf,
  requirePermission('media:write'),
  validate({ body: registerMediaSchema }),
  asyncHandler(async (req, res) => {
    const created = await Media.create({
      ...req.body,
      uploadedBy: req.user._id,
    });
    await recordAuditLog({
      req,
      action: 'media.register',
      resourceType: 'Media',
      resourceId: created._id,
      summary: `Registered media asset ${created.publicId}`,
    });
    return sendCreated(res, created);
  })
);

router.post(
  '/upload',
  requireAuth,
  verifyCsrf,
  requirePermission('media:write'),
  adminMediaUpload.single('file'),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      throw new AppError('No media file provided.', 400, 'FILE_REQUIRED');
    }
    const folder = req.body.folder || 'general';
    const isVideo = req.file.mimetype.startsWith('video/');
    const uploaded = await uploadBufferToCloudinary(req.file.buffer, {
      folder,
      resourceType: isVideo ? 'video' : req.file.mimetype === 'application/pdf' ? 'raw' : 'image',
      filename: req.file.originalname,
    });
    if (!uploaded) {
      throw new AppError(
        'Cloudinary is not configured on the server. Configure CLOUDINARY_* variables first.',
        503,
        'CLOUDINARY_UNCONFIGURED'
      );
    }

    const created = await Media.create({
      publicId: uploaded.public_id,
      secureUrl: uploaded.secure_url,
      resourceType: uploaded.resource_type === 'video' ? 'video' : uploaded.resource_type === 'raw' ? 'raw' : 'image',
      folder: uploaded.folder || `rds-group/${folder}`,
      originalFilename: req.file.originalname,
      format: uploaded.format || '',
      width: uploaded.width || null,
      height: uploaded.height || null,
      bytes: uploaded.bytes || req.file.size,
      duration: uploaded.duration || null,
      altText: req.body.altText || '',
      caption: req.body.caption || '',
      uploadedBy: req.user._id,
    });

    await recordAuditLog({
      req,
      action: 'media.upload',
      resourceType: 'Media',
      resourceId: created._id,
      summary: `Uploaded media ${created.originalFilename}`,
    });
    return sendCreated(res, created);
  })
);

router.put(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('media:write'),
  asyncHandler(async (req, res) => {
    const media = await Media.findById(req.params.id);
    if (!media) throw new AppError('Media asset not found.', 404, 'NOT_FOUND');

    const allowed = ['altText', 'caption', 'tags', 'companyId'];
    for (const key of allowed) {
      if (req.body[key] !== undefined) media[key] = req.body[key];
    }
    await media.save();
    await recordAuditLog({
      req,
      action: 'media.update',
      resourceType: 'Media',
      resourceId: media._id,
      summary: `Updated metadata for ${media.publicId}`,
    });
    return sendSuccess(res, media);
  })
);

router.delete(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('media:delete'),
  asyncHandler(async (req, res) => {
    const media = await Media.findById(req.params.id);
    if (!media) throw new AppError('Media asset not found.', 404, 'NOT_FOUND');

    await deleteCloudinaryAsset(media.publicId, media.resourceType);
    await media.deleteOne();

    await recordAuditLog({
      req,
      action: 'media.delete',
      resourceType: 'Media',
      resourceId: media._id,
      summary: `Deleted media asset ${media.publicId}`,
    });
    return sendSuccess(res, { deleted: true, id: media._id });
  })
);

export default router;
