import path from 'node:path';
import multer from 'multer';
import { ENQUIRY_UPLOAD_LIMITS } from '@rds/shared';
import { AppError } from '../utils/apiResponse.js';

/**
 * Verify binary magic bytes so spoofed executables renamed to .pdf/.jpg are rejected.
 */
export function hasValidMagicBytes(buffer, mimeType) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 4) return false;
  switch (mimeType) {
    case 'application/pdf':
      return buffer.subarray(0, 4).toString('ascii') === '%PDF';
    case 'image/jpeg':
      return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    case 'image/png':
      return (
        buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47
      );
    case 'image/webp':
      return (
        buffer.length >= 12 &&
        buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buffer.subarray(8, 12).toString('ascii') === 'WEBP'
      );
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
      return buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04;
    default:
      return false;
  }
}

const enquiryStorage = multer.memoryStorage();

export const enquiryAttachmentUpload = multer({
  storage: enquiryStorage,
  limits: {
    files: ENQUIRY_UPLOAD_LIMITS.MAX_FILES,
    fileSize: ENQUIRY_UPLOAD_LIMITS.MAX_FILE_SIZE_BYTES,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const mimeAllowed = ENQUIRY_UPLOAD_LIMITS.ALLOWED_MIME_TYPES.includes(file.mimetype);
    const extAllowed = ENQUIRY_UPLOAD_LIMITS.ALLOWED_EXTENSIONS.includes(ext);
    if (!mimeAllowed || !extAllowed) {
      return cb(
        new AppError(
          `Unsupported file type (${ext || file.mimetype}). Allowed: PDF, JPG, PNG, WEBP, DOCX.`,
          400,
          'INVALID_FILE_TYPE'
        )
      );
    }
    return cb(null, true);
  },
});

export function validateUploadedFileSignatures(req, _res, next) {
  const files = req.files || (req.file ? [req.file] : []);
  for (const file of files) {
    if (!hasValidMagicBytes(file.buffer, file.mimetype)) {
      return next(
        new AppError(
          `File "${file.originalname}" failed binary signature verification.`,
          400,
          'INVALID_FILE_SIGNATURE'
        )
      );
    }
  }
  return next();
}

const ADMIN_MEDIA_MIMES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'video/mp4',
  'video/webm',
  'application/pdf',
]);

export const adminMediaUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    files: 1,
    fileSize: 30 * 1024 * 1024, // 30 MB
  },
  fileFilter: (_req, file, cb) => {
    if (!ADMIN_MEDIA_MIMES.has(file.mimetype)) {
      return cb(new AppError('Unsupported media MIME type.', 400, 'INVALID_MEDIA_TYPE'));
    }
    return cb(null, true);
  },
});
