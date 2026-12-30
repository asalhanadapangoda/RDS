import mongoose from 'mongoose';
import { CONTENT_STATUS_LIST, CONTENT_STATUSES } from '@rds/shared';

const certificationSchema = new mongoose.Schema(
  {
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['registration', 'quality', 'safety', 'membership'],
      default: 'quality',
    },
    identifier: { type: String, trim: true, default: '' },
    issuingBody: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    verified: { type: Boolean, default: true, index: true },
    documentMedia: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', default: null },
    displayOrder: { type: Number, default: 10 },
    status: { type: String, enum: CONTENT_STATUS_LIST, default: CONTENT_STATUSES.PUBLISHED },
  },
  { collection: 'certifications', timestamps: true }
);

certificationSchema.index({ companyId: 1, verified: 1, displayOrder: 1 });

export default mongoose.model('Certification', certificationSchema);
