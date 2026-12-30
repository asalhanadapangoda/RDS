import mongoose from 'mongoose';
import { CONTENT_STATUS_LIST, CONTENT_STATUSES } from '@rds/shared';
import { faqItemSubSchema, seoSubSchema } from './sharedSchemas.js';

const insightSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    category: { type: String, required: true, trim: true, index: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    coverMedia: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', default: null },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    authorName: { type: String, trim: true, default: 'RDS Engineering Team' },
    tags: { type: [String], default: [] },
    faqItems: { type: [faqItemSubSchema], default: [] },
    readingTimeMinutes: { type: Number, default: 4 },
    publishedAt: { type: Date, default: null, index: true },
    featured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: CONTENT_STATUS_LIST,
      default: CONTENT_STATUSES.DRAFT,
      index: true,
    },
    seo: { type: seoSubSchema, default: () => ({}) },
  },
  { collection: 'insights', timestamps: true }
);

insightSchema.index({ status: 1, publishedAt: -1 });
insightSchema.index({ title: 'text', excerpt: 'text', content: 'text' });

export default mongoose.model('Insight', insightSchema);
