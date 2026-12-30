import mongoose from 'mongoose';
import { ENQUIRY_STATUS_LIST, ENQUIRY_STATUSES } from '@rds/shared';

const attachmentSubSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true, trim: true },
    mimeType: { type: String, required: true, trim: true },
    bytes: { type: Number, required: true },
    url: { type: String, trim: true, default: '' },
    publicId: { type: String, trim: true, default: '' },
    storageStatus: { type: String, enum: ['cloudinary', 'metadata_only'], default: 'cloudinary' },
  },
  { _id: false }
);

const adminNoteSubSchema = new mongoose.Schema(
  {
    note: { type: String, required: true, trim: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, trim: true, default: '' },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const enquirySchema = new mongoose.Schema(
  {
    referenceCode: { type: String, required: true, unique: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    companyName: { type: String, trim: true, default: '' },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    country: { type: String, trim: true, default: 'Sri Lanka' },
    businessUnitId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      default: null,
      index: true,
    },
    businessUnitSlug: { type: String, trim: true, default: 'rds-building-constructors', index: true },
    serviceCategory: { type: String, trim: true, default: 'General Enquiry' },
    projectLocation: { type: String, required: true, trim: true },
    projectDescription: { type: String, trim: true, default: '' },
    estimatedSize: { type: String, trim: true, default: '' },
    attachments: { type: [attachmentSubSchema], default: [] },
    status: {
      type: String,
      enum: ENQUIRY_STATUS_LIST,
      default: ENQUIRY_STATUSES.NEW,
      index: true,
    },
    priority: {
      type: String,
      enum: ['low', 'normal', 'high', 'urgent'],
      default: 'normal',
    },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    followUpDate: { type: Date, default: null },
    adminNotes: { type: [adminNoteSubSchema], default: [] },
    sourcePage: { type: String, trim: true, default: '' },
    ipHash: { type: String, trim: true, default: '' },
  },
  { collection: 'enquiries', timestamps: true }
);

enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ businessUnitSlug: 1, status: 1, createdAt: -1 });

export default mongoose.model('Enquiry', enquirySchema);
