import { PUBLICATION_STATUSES, type PublicationStatus } from "@rds/shared-types";
import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";
import { cmsBlockSubSchema, seoSubSchema } from "./common.js";

export interface IMedia extends Document {
  publicId: string;
  url: string;
  secureUrl: string;
  resourceType: "image" | "video" | "raw";
  format?: string;
  mimeType: string;
  bytes?: number;
  width?: number;
  height?: number;
  folder: string;
  category?: string;
  alt: string;
  caption?: string;
  driveFileId?: string;
  uploadedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const mediaSchema = new Schema<IMedia>(
  {
    publicId: { type: String, required: true, unique: true, trim: true },
    url: { type: String, required: true, trim: true },
    secureUrl: { type: String, required: true, trim: true },
    resourceType: { type: String, enum: ["image", "video", "raw"], default: "image" },
    format: { type: String, trim: true },
    mimeType: { type: String, required: true, trim: true },
    bytes: { type: Number, min: 0 },
    width: { type: Number, min: 0 },
    height: { type: Number, min: 0 },
    folder: { type: String, required: true, trim: true, default: "rds-group/general" },
    category: { type: String, trim: true },
    alt: { type: String, required: true, trim: true },
    caption: { type: String, trim: true },
    driveFileId: { type: String, trim: true },
    uploadedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, collection: "media" }
);

mediaSchema.index({ folder: 1, createdAt: -1 });
mediaSchema.index({ category: 1, resourceType: 1 });

export interface IPage extends Document {
  title: string;
  slug: string;
  template: string;
  contentBlocks: unknown[];
  seo?: Record<string, unknown>;
  publicationStatus: PublicationStatus;
  updatedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const pageSchema = new Schema<IPage>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    template: { type: String, default: "default" },
    contentBlocks: { type: [cmsBlockSubSchema], default: [] },
    seo: { type: seoSubSchema },
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "draft" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, collection: "pages" }
);

export interface IExperienceStat extends Document {
  key: string;
  label: string;
  value: string;
  numericValue?: number;
  unit?: string;
  reportingPeriod: string;
  verificationDate: Date;
  sourceDocument: string;
  approvedForPublicDisplay: boolean;
  displayOrder: number;
}

const experienceStatSchema = new Schema<IExperienceStat>(
  {
    key: { type: String, required: true, unique: true, trim: true },
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
    numericValue: { type: Number },
    unit: { type: String, trim: true },
    reportingPeriod: { type: String, required: true, trim: true },
    verificationDate: { type: Date, required: true },
    sourceDocument: { type: String, required: true, trim: true },
    approvedForPublicDisplay: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "experienceStats" }
);

export interface IFacility extends Document {
  name: string;
  slug: string;
  address: string;
  areaSqFt?: number;
  description: string;
  processes: string[];
  imageIds: Types.ObjectId[];
  publicationStatus: PublicationStatus;
}

const facilitySchema = new Schema<IFacility>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    address: { type: String, required: true, trim: true },
    areaSqFt: { type: Number, min: 0 },
    description: { type: String, required: true, trim: true },
    processes: [{ type: String, trim: true }],
    imageIds: [{ type: Schema.Types.ObjectId, ref: "Media" }],
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "published" },
  },
  { timestamps: true, collection: "facilities" }
);

export interface IEquipment extends Document {
  name: string;
  category: "workshop" | "site_lifting" | "transport" | "erection";
  description?: string;
  specifications?: Record<string, string>;
  imageId?: Types.ObjectId;
  publicationStatus: PublicationStatus;
}

const equipmentSchema = new Schema<IEquipment>(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["workshop", "site_lifting", "transport", "erection"],
      required: true,
    },
    description: { type: String, trim: true },
    specifications: { type: Schema.Types.Mixed, default: {} },
    imageId: { type: Schema.Types.ObjectId, ref: "Media" },
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "published" },
  },
  { timestamps: true, collection: "equipment" }
);

export interface IArticle extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImageId?: Types.ObjectId;
  authorId?: Types.ObjectId;
  publishedAt?: Date;
  seo?: Record<string, unknown>;
  publicationStatus: PublicationStatus;
}

const articleSchema = new Schema<IArticle>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    category: { type: String, required: true, trim: true },
    tags: [{ type: String, trim: true }],
    coverImageId: { type: Schema.Types.ObjectId, ref: "Media" },
    authorId: { type: Schema.Types.ObjectId, ref: "User" },
    publishedAt: { type: Date },
    seo: { type: seoSubSchema },
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "draft" },
  },
  { timestamps: true, collection: "articles" }
);

articleSchema.index({ publicationStatus: 1, publishedAt: -1 });
articleSchema.index({ title: "text", excerpt: "text" });

export interface IDownload extends Document {
  title: string;
  slug: string;
  description: string;
  category: string;
  mediaId?: Types.ObjectId;
  fileUrl?: string;
  version?: string;
  publicationStatus: PublicationStatus;
}

const downloadSchema = new Schema<IDownload>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    mediaId: { type: Schema.Types.ObjectId, ref: "Media" },
    fileUrl: { type: String, trim: true },
    version: { type: String, trim: true },
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "draft" },
  },
  { timestamps: true, collection: "downloads" }
);

export const MediaModel: Model<IMedia> =
  (mongoose.models.Media as Model<IMedia> | undefined) ??
  mongoose.model<IMedia>("Media", mediaSchema);
export const PageModel: Model<IPage> =
  (mongoose.models.Page as Model<IPage> | undefined) ??
  mongoose.model<IPage>("Page", pageSchema);
export const ExperienceStatModel: Model<IExperienceStat> =
  (mongoose.models.ExperienceStat as Model<IExperienceStat> | undefined) ??
  mongoose.model<IExperienceStat>("ExperienceStat", experienceStatSchema);
export const FacilityModel: Model<IFacility> =
  (mongoose.models.Facility as Model<IFacility> | undefined) ??
  mongoose.model<IFacility>("Facility", facilitySchema);
export const EquipmentModel: Model<IEquipment> =
  (mongoose.models.Equipment as Model<IEquipment> | undefined) ??
  mongoose.model<IEquipment>("Equipment", equipmentSchema);
export const ArticleModel: Model<IArticle> =
  (mongoose.models.Article as Model<IArticle> | undefined) ??
  mongoose.model<IArticle>("Article", articleSchema);
export const DownloadModel: Model<IDownload> =
  (mongoose.models.Download as Model<IDownload> | undefined) ??
  mongoose.model<IDownload>("Download", downloadSchema);
