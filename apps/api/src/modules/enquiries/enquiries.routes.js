import crypto from 'node:crypto';
import { Router } from 'express';
import { publicEnquirySchema, updateEnquiryAdminSchema } from '@rds/shared';
import { uploadBufferToCloudinary } from '../../config/cloudinary.js';
import { sendEnquiryNotification } from '../../config/mailer.js';
import { Company, Enquiry } from '../../models/index.js';
import { requireAuth, requirePermission, verifyCsrf } from '../../middleware/auth.js';
import { enquiryLimiter } from '../../middleware/rateLimit.js';
import { enquiryAttachmentUpload, validateUploadedFileSignatures } from '../../middleware/upload.js';
import { validate } from '../../middleware/validate.js';
import { AppError, asyncHandler, sendCreated, sendSuccess } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';
import { buildPaginationMeta, parsePagination } from '../../utils/pagination.js';
import { escapeRegex, hashIp } from '../../utils/sanitize.js';

const router = Router();

function generateReferenceCode(businessUnitSlug = '') {
  const prefix = businessUnitSlug === 'avelora' ? 'AVL' : 'RDS';
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${year}-${suffix}`;
}

/**
 * Public enquiry submission supporting JSON or multipart/form-data with attachments.
 */
router.post(
  '/',
  enquiryLimiter,
  enquiryAttachmentUpload.array('attachments', 3),
  validateUploadedFileSignatures,
  validate({ body: publicEnquirySchema }),
  asyncHandler(async (req, res) => {
    const { website: _honeypot, ...payload } = req.body;
    const company = await Company.findOne({ slug: payload.businessUnitSlug }).select('_id slug');

    const attachments = [];
    for (const file of req.files || []) {
      const uploaded = await uploadBufferToCloudinary(file.buffer, {
        folder: `enquiries/${payload.businessUnitSlug}`,
        resourceType: file.mimetype.startsWith('image/') ? 'image' : 'raw',
        filename: file.originalname,
      });
      attachments.push({
        filename: file.originalname,
        mimeType: file.mimetype,
        bytes: file.size,
        url: uploaded?.secure_url || '',
        publicId: uploaded?.public_id || '',
        storageStatus: uploaded ? 'cloudinary' : 'metadata_only',
      });
    }

    const enquiry = await Enquiry.create({
      ...payload,
      referenceCode: generateReferenceCode(payload.businessUnitSlug),
      businessUnitId: company?._id || null,
      attachments,
      ipHash: hashIp(req.ip),
    });

    // Send email asynchronously without failing the user request if SMTP is temporarily unreachable
    sendEnquiryNotification(enquiry).catch(() => {});

    return sendCreated(res, {
      referenceCode: enquiry.referenceCode,
      status: enquiry.status,
      createdAt: enquiry.createdAt,
      attachmentsCount: attachments.length,
    });
  })
);

router.get(
  '/',
  requireAuth,
  requirePermission('enquiries:read'),
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query, 20, 100);
    const filter = {};
    if (req.query.status) filter.status = String(req.query.status);
    if (req.query.businessUnitSlug) filter.businessUnitSlug = String(req.query.businessUnitSlug);
    if (req.query.search) {
      const rx = new RegExp(escapeRegex(String(req.query.search)), 'i');
      filter.$or = [
        { referenceCode: rx },
        { fullName: rx },
        { companyName: rx },
        { email: rx },
        { projectLocation: rx },
      ];
    }

    const [items, total] = await Promise.all([
      Enquiry.find(filter)
        .populate('businessUnitId', 'name slug')
        .populate('assignedTo', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Enquiry.countDocuments(filter),
    ]);

    return sendSuccess(res, items, buildPaginationMeta({ page, limit, total }));
  })
);

router.get(
  '/:id',
  requireAuth,
  requirePermission('enquiries:read'),
  asyncHandler(async (req, res) => {
    const enquiry = await Enquiry.findById(req.params.id)
      .populate('businessUnitId', 'name slug')
      .populate('assignedTo', 'name email')
      .lean();
    if (!enquiry) throw new AppError('Enquiry not found.', 404, 'ENQUIRY_NOT_FOUND');
    return sendSuccess(res, enquiry);
  })
);

router.patch(
  '/:id',
  requireAuth,
  verifyCsrf,
  requirePermission('enquiries:write'),
  validate({ body: updateEnquiryAdminSchema }),
  asyncHandler(async (req, res) => {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) throw new AppError('Enquiry not found.', 404, 'ENQUIRY_NOT_FOUND');

    const before = { status: enquiry.status, priority: enquiry.priority };
    const { note, ...updates } = req.body;
    Object.assign(enquiry, updates);
    if (note) {
      enquiry.adminNotes.push({
        note,
        authorId: req.user._id,
        authorName: req.user.name,
      });
    }
    await enquiry.save();

    await recordAuditLog({
      req,
      action: 'enquiry.update',
      resourceType: 'Enquiry',
      resourceId: enquiry._id,
      summary: `Updated enquiry ${enquiry.referenceCode} (${enquiry.status})`,
      before,
      after: { status: enquiry.status, priority: enquiry.priority },
    });

    return sendSuccess(res, enquiry);
  })
);

export default router;
