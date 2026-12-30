import mongoose from 'mongoose';
import {
  CONTENT_STATUS_LIST,
  CONTENT_STATUSES,
  PROJECT_STATE_LIST,
  PROJECT_STATES,
} from '@rds/shared';
import { seoSubSchema } from './sharedSchemas.js';

const beforeAfterSubSchema = new mongoose.Schema(
  {
    label: { type: String, trim: true, default: '' },
    beforeMedia: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', required: true },
    afterMedia: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', required: true },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    categoryIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ProjectCategory', index: true }],
    clientName: { type: String, trim: true, default: '' },
    showClientName: { type: Boolean, default: true },
    consultant: { type: String, trim: true, default: '' },
    location: { type: String, required: true, trim: true, index: true },
    country: { type: String, trim: true, default: 'Sri Lanka' },
    buildingAreaSqFt: { type: Number, default: null },
    areaDisplay: { type: String, trim: true, default: '' },
    storeys: { type: Number, default: null },
    projectState: {
      type: String,
      enum: PROJECT_STATE_LIST,
      default: PROJECT_STATES.COMPLETED,
      index: true,
    },
    projectDate: { type: String, trim: true, default: '' },
    commencementDate: { type: String, trim: true, default: '' },
    completionDate: { type: String, trim: true, default: '' },
    durationMonths: { type: Number, default: null },
    contractValueLKR: { type: Number, default: null },
    showContractValue: { type: Boolean, default: false },
    overview: { type: String, required: true, trim: true },
    scope: { type: [String], default: [] },
    engineeringDetails: {
      structuralSystem: { type: String, trim: true, default: '' },
      span: { type: String, trim: true, default: '' },
      cladding: { type: String, trim: true, default: '' },
      foundation: { type: String, trim: true, default: '' },
      notes: { type: String, trim: true, default: '' },
    },
    coverMedia: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', default: null },
    gallery: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Media' }],
    videos: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Media' }],
    beforeAfterPairs: { type: [beforeAfterSubSchema], default: [] },
    driveProjectSlugs: { type: [String], default: [] },
    sourceReferences: { type: [String], default: [] },
    featured: { type: Boolean, default: false, index: true },
    displayOrder: { type: Number, default: 100 },
    status: {
      type: String,
      enum: CONTENT_STATUS_LIST,
      default: CONTENT_STATUSES.DRAFT,
      index: true,
    },
    seo: { type: seoSubSchema, default: () => ({}) },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { collection: 'projects', timestamps: true }
);

projectSchema.index({ status: 1, featured: -1, displayOrder: 1 });
projectSchema.index({ companyId: 1, status: 1, projectState: 1 });
projectSchema.index({
  title: 'text',
  clientName: 'text',
  location: 'text',
  overview: 'text',
});

export default mongoose.model('Project', projectSchema);
