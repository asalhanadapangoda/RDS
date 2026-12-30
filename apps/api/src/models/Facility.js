import mongoose from 'mongoose';
import { CONTENT_STATUS_LIST, CONTENT_STATUSES } from '@rds/shared';
import { seoSubSchema } from './sharedSchemas.js';

const processSubSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const equipmentSubSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, enum: ['workshop', 'site', 'lifting', 'transport'], default: 'workshop' },
    description: { type: String, trim: true, default: '' },
    mediaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', default: null },
  },
  { _id: false }
);

const facilitySchema = new mongoose.Schema(
  {
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    type: {
      type: String,
      enum: ['workshop', 'equipment', 'site-resources'],
      default: 'workshop',
      index: true,
    },
    address: { type: String, trim: true, default: '' },
    areaSqFt: { type: Number, default: null },
    summary: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    processes: { type: [processSubSchema], default: [] },
    equipmentList: { type: [equipmentSubSchema], default: [] },
    gallery: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Media' }],
    videos: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Media' }],
    displayOrder: { type: Number, default: 10 },
    status: { type: String, enum: CONTENT_STATUS_LIST, default: CONTENT_STATUSES.PUBLISHED },
    seo: { type: seoSubSchema, default: () => ({}) },
  },
  { collection: 'facilities', timestamps: true }
);

facilitySchema.index({ companyId: 1, type: 1, status: 1 });

export default mongoose.model('Facility', facilitySchema);
