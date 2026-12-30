import mongoose from 'mongoose';
import { CONTENT_STATUS_LIST, CONTENT_STATUSES } from '@rds/shared';
import { faqItemSubSchema, seoSubSchema } from './sharedSchemas.js';

const serviceSchema = new mongoose.Schema(
  {
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, trim: true, default: '' },
    pillarNumber: { type: Number, default: null },
    summary: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
    applications: { type: String, trim: true, default: '' },
    scope: { type: String, trim: true, default: '' },
    materials: { type: String, trim: true, default: '' },
    accessories: { type: String, trim: true, default: '' },
    deliverables: { type: [String], default: [] },
    faqItems: { type: [faqItemSubSchema], default: [] },
    coverMedia: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', default: null },
    gallery: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Media' }],
    featured: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 10 },
    status: { type: String, enum: CONTENT_STATUS_LIST, default: CONTENT_STATUSES.PUBLISHED },
    seo: { type: seoSubSchema, default: () => ({}) },
  },
  { collection: 'services', timestamps: true }
);

serviceSchema.index({ companyId: 1, status: 1, displayOrder: 1 });
serviceSchema.index({ pillarNumber: 1, status: 1 });

export default mongoose.model('Service', serviceSchema);
