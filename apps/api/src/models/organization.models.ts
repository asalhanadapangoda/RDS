import { PUBLICATION_STATUSES, type PublicationStatus } from "@rds/shared-types";
import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";
import { cmsBlockSubSchema, seoSubSchema } from "./common.js";

export interface IBusiness extends Document {
  name: string;
  slug: string;
  tagline?: string;
  logoId?: Types.ObjectId;
  description: string;
  fullDescription?: string;
  corePillarIds: Types.ObjectId[];
  brandTheme: "rds-core" | "rds-roofing" | "rds-heavy" | "avelora-warm";
  contactInformation: {
    address?: string;
    phones?: string[];
    email?: string;
  };
  contentBlocks: unknown[];
  seo?: Record<string, unknown>;
  displayOrder: number;
  publicationStatus: PublicationStatus;
  createdAt: Date;
  updatedAt: Date;
}

const businessSchema = new Schema<IBusiness>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, trim: true },
    logoId: { type: Schema.Types.ObjectId, ref: "Media" },
    description: { type: String, required: true, trim: true },
    fullDescription: { type: String, trim: true },
    corePillarIds: [{ type: Schema.Types.ObjectId, ref: "CorePillar" }],
    brandTheme: {
      type: String,
      enum: ["rds-core", "rds-roofing", "rds-heavy", "avelora-warm"],
      default: "rds-core",
    },
    contactInformation: {
      address: { type: String, trim: true },
      phones: [{ type: String, trim: true }],
      email: { type: String, trim: true },
    },
    contentBlocks: { type: [cmsBlockSubSchema], default: [] },
    seo: { type: seoSubSchema },
    displayOrder: { type: Number, default: 0 },
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "published" },
  },
  { timestamps: true, collection: "businesses" }
);

businessSchema.index({ publicationStatus: 1, displayOrder: 1 });

export interface ICorePillar extends Document {
  name: string;
  slug: string;
  pillarNumber: string;
  shortDescription: string;
  fullDescription: string;
  heroImageId?: Types.ObjectId;
  heroVideoId?: Types.ObjectId;
  businessIds: Types.ObjectId[];
  capabilities: string[];
  serviceIds: Types.ObjectId[];
  industryIds: Types.ObjectId[];
  galleryIds: Types.ObjectId[];
  faqs: Array<{ question: string; answer: string }>;
  contentBlocks: unknown[];
  themeVariant: "rds-dark" | "rds-light" | "avelora-warm";
  layoutVariant: string;
  seo?: Record<string, unknown>;
  displayOrder: number;
  publicationStatus: PublicationStatus;
  createdAt: Date;
  updatedAt: Date;
}

const corePillarSchema = new Schema<ICorePillar>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    pillarNumber: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    fullDescription: { type: String, required: true, trim: true },
    heroImageId: { type: Schema.Types.ObjectId, ref: "Media" },
    heroVideoId: { type: Schema.Types.ObjectId, ref: "Media" },
    businessIds: [{ type: Schema.Types.ObjectId, ref: "Business" }],
    capabilities: [{ type: String, trim: true }],
    serviceIds: [{ type: Schema.Types.ObjectId, ref: "Service" }],
    industryIds: [{ type: Schema.Types.ObjectId, ref: "Industry" }],
    galleryIds: [{ type: Schema.Types.ObjectId, ref: "Media" }],
    faqs: [
      {
        question: { type: String, required: true, trim: true },
        answer: { type: String, required: true, trim: true },
      },
    ],
    contentBlocks: { type: [cmsBlockSubSchema], default: [] },
    themeVariant: {
      type: String,
      enum: ["rds-dark", "rds-light", "avelora-warm"],
      default: "rds-dark",
    },
    layoutVariant: { type: String, default: "standard" },
    seo: { type: seoSubSchema },
    displayOrder: { type: Number, default: 0 },
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "published" },
  },
  { timestamps: true, collection: "corePillars" }
);

corePillarSchema.index({ publicationStatus: 1, displayOrder: 1 });

export interface IService extends Document {
  name: string;
  slug: string;
  category: string;
  summary: string;
  scope?: string;
  applications?: string;
  corePillarId?: Types.ObjectId;
  businessId?: Types.ObjectId;
  displayOrder: number;
  publicationStatus: PublicationStatus;
}

const serviceSchema = new Schema<IService>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    scope: { type: String, trim: true },
    applications: { type: String, trim: true },
    corePillarId: { type: Schema.Types.ObjectId, ref: "CorePillar" },
    businessId: { type: Schema.Types.ObjectId, ref: "Business" },
    displayOrder: { type: Number, default: 0 },
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "published" },
  },
  { timestamps: true, collection: "services" }
);

serviceSchema.index({ corePillarId: 1, publicationStatus: 1, displayOrder: 1 });

export interface IIndustry extends Document {
  name: string;
  slug: string;
  description: string;
  heroImageId?: Types.ObjectId;
  isVerifiedClassification: boolean;
  displayOrder: number;
  seo?: Record<string, unknown>;
  publicationStatus: PublicationStatus;
}

const industrySchema = new Schema<IIndustry>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true },
    heroImageId: { type: Schema.Types.ObjectId, ref: "Media" },
    isVerifiedClassification: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
    seo: { type: seoSubSchema },
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "published" },
  },
  { timestamps: true, collection: "industries" }
);

export interface IClient extends Document {
  name: string;
  slug: string;
  sector?: string;
  logoId?: Types.ObjectId;
  website?: string;
  approvedForPublicDisplay: boolean;
  displayOrder: number;
}

const clientSchema = new Schema<IClient>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    sector: { type: String, trim: true },
    logoId: { type: Schema.Types.ObjectId, ref: "Media" },
    website: { type: String, trim: true },
    approvedForPublicDisplay: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "clients" }
);

export interface ICoreValue extends Document {
  title: string;
  slug: string;
  description: string;
  displayOrder: number;
  publicationStatus: PublicationStatus;
}

const coreValueSchema = new Schema<ICoreValue>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true },
    displayOrder: { type: Number, default: 0 },
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "published" },
  },
  { timestamps: true, collection: "coreValues" }
);

export interface ITeamMember extends Document {
  fullName: string;
  title: string;
  division?: string;
  bio?: string;
  message?: string;
  photoId?: Types.ObjectId;
  isLeadership: boolean;
  displayOrder: number;
  publicationStatus: PublicationStatus;
}

const teamMemberSchema = new Schema<ITeamMember>(
  {
    fullName: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    division: { type: String, trim: true },
    bio: { type: String, trim: true },
    message: { type: String, trim: true },
    photoId: { type: Schema.Types.ObjectId, ref: "Media" },
    isLeadership: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "published" },
  },
  { timestamps: true, collection: "teamMembers" }
);

export const BusinessModel: Model<IBusiness> =
  (mongoose.models.Business as Model<IBusiness> | undefined) ??
  mongoose.model<IBusiness>("Business", businessSchema);
export const CorePillarModel: Model<ICorePillar> =
  (mongoose.models.CorePillar as Model<ICorePillar> | undefined) ??
  mongoose.model<ICorePillar>("CorePillar", corePillarSchema);
export const ServiceModel: Model<IService> =
  (mongoose.models.Service as Model<IService> | undefined) ??
  mongoose.model<IService>("Service", serviceSchema);
export const IndustryModel: Model<IIndustry> =
  (mongoose.models.Industry as Model<IIndustry> | undefined) ??
  mongoose.model<IIndustry>("Industry", industrySchema);
export const ClientModel: Model<IClient> =
  (mongoose.models.Client as Model<IClient> | undefined) ??
  mongoose.model<IClient>("Client", clientSchema);
export const CoreValueModel: Model<ICoreValue> =
  (mongoose.models.CoreValue as Model<ICoreValue> | undefined) ??
  mongoose.model<ICoreValue>("CoreValue", coreValueSchema);
export const TeamMemberModel: Model<ITeamMember> =
  (mongoose.models.TeamMember as Model<ITeamMember> | undefined) ??
  mongoose.model<ITeamMember>("TeamMember", teamMemberSchema);
