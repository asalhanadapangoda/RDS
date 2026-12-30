import mongoose from 'mongoose';
import { CONTENT_STATUS_LIST, CONTENT_STATUSES } from '@rds/shared';

const testimonialSchema = new mongoose.Schema(
  {
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', default: null },
    quote: { type: String, required: true, trim: true },
    authorName: { type: String, required: true, trim: true },
    authorTitle: { type: String, trim: true, default: '' },
    clientOrganization: { type: String, required: true, trim: true },
    verified: { type: Boolean, default: false },
    approvedForPublic: { type: Boolean, default: false, index: true },
    displayOrder: { type: Number, default: 10 },
    status: { type: String, enum: CONTENT_STATUS_LIST, default: CONTENT_STATUSES.DRAFT },
  },
  { collection: 'testimonials', timestamps: true }
);

testimonialSchema.index({ companyId: 1, approvedForPublic: 1, verified: 1, status: 1 });

export default mongoose.model('Testimonial', testimonialSchema);
