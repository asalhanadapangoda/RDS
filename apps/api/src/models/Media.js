import mongoose from 'mongoose';

const mediaSchema = new mongoose.Schema(
  {
    publicId: { type: String, required: true, unique: true, trim: true },
    secureUrl: { type: String, required: true, trim: true },
    resourceType: {
      type: String,
      enum: ['image', 'video', 'raw'],
      default: 'image',
      index: true,
    },
    folder: { type: String, trim: true, default: 'rds-group/general', index: true },
    originalFilename: { type: String, trim: true, default: '' },
    format: { type: String, trim: true, default: '' },
    width: { type: Number, default: null },
    height: { type: Number, default: null },
    bytes: { type: Number, default: null },
    duration: { type: Number, default: null },
    altText: { type: String, trim: true, default: '' },
    caption: { type: String, trim: true, default: '' },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', default: null, index: true },
    tags: { type: [String], default: [], index: true },
    sourceDriveFileId: { type: String, trim: true, default: null },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { collection: 'media', timestamps: true }
);

mediaSchema.index({ folder: 1, resourceType: 1, createdAt: -1 });

export default mongoose.model('Media', mediaSchema);
