import { CMS_BLOCK_TYPES } from "@rds/shared-types";
import { Schema } from "mongoose";

export const seoSubSchema = new Schema(
  {
    title: { type: String, trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 320 },
    canonicalUrl: { type: String, trim: true },
    ogImage: { type: String, trim: true },
    noIndex: { type: Boolean, default: false },
    keywords: [{ type: String, trim: true, maxlength: 60 }],
  },
  { _id: false }
);

export const cmsBlockSubSchema = new Schema(
  {
    id: { type: String, required: true, trim: true },
    type: { type: String, required: true, enum: CMS_BLOCK_TYPES },
    visible: { type: Boolean, default: true },
    order: { type: Number, required: true, min: 0 },
    variant: { type: String, trim: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { _id: false }
);

export const sourceReferenceSubSchema = new Schema(
  {
    document: { type: String, required: true, trim: true },
    section: { type: String, trim: true },
    note: { type: String, trim: true },
    conflictFlag: { type: Boolean, default: false },
  },
  { _id: false }
);
