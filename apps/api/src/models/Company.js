import mongoose from 'mongoose';
import { CONTENT_STATUS_LIST, CONTENT_STATUSES, THEME_KEYS } from '@rds/shared';
import { seoSubSchema } from './sharedSchemas.js';

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    legalName: { type: String, trim: true, default: '' },
    alternateNames: { type: [String], default: [] },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, trim: true, default: '' },
    themeKey: {
      type: String,
      enum: Object.values(THEME_KEYS),
      default: THEME_KEYS.RDS_CORPORATE,
    },
    shortDescription: { type: String, trim: true, default: '' },
    overview: { type: String, trim: true, default: '' },
    philosophy: { type: String, trim: true, default: '' },
    approach: { type: String, trim: true, default: '' },
    vision: { type: String, trim: true, default: '' },
    mission: { type: String, trim: true, default: '' },
    coreValues: { type: [String], default: [] },
    highlights: { type: [String], default: [] },
    logo: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', default: null },
    heroMedia: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', default: null },
    contact: {
      address: { type: String, trim: true, default: '' },
      phones: { type: [String], default: [] },
      email: { type: String, trim: true, default: '' },
    },
    registration: {
      companyNumber: { type: String, trim: true, default: '' },
      taxNumber: { type: String, trim: true, default: '' },
      bankingPartners: { type: [String], default: [] },
    },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
    displayOrder: { type: Number, default: 10 },
    status: { type: String, enum: CONTENT_STATUS_LIST, default: CONTENT_STATUSES.PUBLISHED },
    seo: { type: seoSubSchema, default: () => ({}) },
  },
  { collection: 'companies', timestamps: true }
);

companySchema.index({ status: 1, displayOrder: 1 });

export default mongoose.model('Company', companySchema);
