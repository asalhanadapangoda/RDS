import mongoose from 'mongoose';

const projectStageSchema = new mongoose.Schema(
  {
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    stageNumber: { type: Number, required: true, min: 1, max: 20 },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
    summary: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    deliverables: { type: [String], default: [] },
    qualityCheckpoints: { type: [String], default: [] },
    mediaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', default: null },
    isActive: { type: Boolean, default: true },
  },
  { collection: 'projectStages', timestamps: true }
);

projectStageSchema.index({ companyId: 1, stageNumber: 1 }, { unique: true });

export default mongoose.model('ProjectStage', projectStageSchema);
