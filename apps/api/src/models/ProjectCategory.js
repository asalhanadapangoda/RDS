import mongoose from 'mongoose';

const projectCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, trim: true, default: '' },
    applicableCompanyIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Company' }],
    displayOrder: { type: Number, default: 10 },
    isActive: { type: Boolean, default: true },
  },
  { collection: 'projectCategories', timestamps: true }
);

projectCategorySchema.index({ isActive: 1, displayOrder: 1 });

export default mongoose.model('ProjectCategory', projectCategorySchema);
