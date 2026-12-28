import {
  PROJECT_STATUSES,
  PUBLICATION_STATUSES,
  type ProjectStatus,
  type PublicationStatus,
} from "@rds/shared-types";
import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";
import { seoSubSchema, sourceReferenceSubSchema } from "./common.js";

export interface IProjectMilestone {
  title: string;
  description?: string;
  date?: Date;
  completed: boolean;
}

export interface IProject extends Document {
  title: string;
  slug: string;
  summary: string;
  description: string;
  businessId: Types.ObjectId;
  corePillarIds: Types.ObjectId[];
  industryIds: Types.ObjectId[];
  serviceIds: Types.ObjectId[];
  clientId?: Types.ObjectId;
  consultant?: string;
  location: string;
  status: ProjectStatus;
  publicationStatus: PublicationStatus;
  scope: string[];
  specifications: Record<string, string | number | boolean>;
  areaSqFt?: number;
  durationMonths?: number;
  contractValueLKR?: number;
  showContractValue: boolean;
  startedAt?: Date;
  expectedCompletionAt?: Date;
  completedAt?: Date;
  engineeringChallenges?: string;
  engineeringSolutions?: string;
  coverImageId?: Types.ObjectId;
  galleryIds: Types.ObjectId[];
  videoIds: Types.ObjectId[];
  milestones: IProjectMilestone[];
  featured: boolean;
  homepageVisibility: boolean;
  displayOrder: number;
  driveProjectSlug?: string;
  sourceReferences: Array<{
    document: string;
    section?: string;
    note?: string;
    conflictFlag?: boolean;
  }>;
  lastVerifiedAt?: Date;
  seo?: Record<string, unknown>;
  createdBy?: Types.ObjectId;
  updatedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    summary: { type: String, required: true, trim: true, maxlength: 500 },
    description: { type: String, required: true, trim: true },
    businessId: { type: Schema.Types.ObjectId, ref: "Business", required: true },
    corePillarIds: [{ type: Schema.Types.ObjectId, ref: "CorePillar" }],
    industryIds: [{ type: Schema.Types.ObjectId, ref: "Industry" }],
    serviceIds: [{ type: Schema.Types.ObjectId, ref: "Service" }],
    clientId: { type: Schema.Types.ObjectId, ref: "Client" },
    consultant: { type: String, trim: true },
    location: { type: String, required: true, trim: true },
    status: { type: String, required: true, enum: PROJECT_STATUSES, default: "planned" },
    publicationStatus: {
      type: String,
      required: true,
      enum: PUBLICATION_STATUSES,
      default: "draft",
    },
    scope: [{ type: String, trim: true }],
    specifications: { type: Schema.Types.Mixed, default: {} },
    areaSqFt: { type: Number, min: 0 },
    durationMonths: { type: Number, min: 0 },
    contractValueLKR: { type: Number, min: 0 },
    showContractValue: { type: Boolean, default: false },
    startedAt: { type: Date },
    expectedCompletionAt: { type: Date },
    completedAt: { type: Date },
    engineeringChallenges: { type: String, trim: true },
    engineeringSolutions: { type: String, trim: true },
    coverImageId: { type: Schema.Types.ObjectId, ref: "Media" },
    galleryIds: [{ type: Schema.Types.ObjectId, ref: "Media" }],
    videoIds: [{ type: Schema.Types.ObjectId, ref: "Media" }],
    milestones: [
      {
        title: { type: String, required: true, trim: true },
        description: { type: String, trim: true },
        date: { type: Date },
        completed: { type: Boolean, default: false },
      },
    ],
    featured: { type: Boolean, default: false },
    homepageVisibility: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
    driveProjectSlug: { type: String, trim: true },
    sourceReferences: { type: [sourceReferenceSubSchema], default: [] },
    lastVerifiedAt: { type: Date },
    seo: { type: seoSubSchema },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, collection: "projects" }
);

projectSchema.index({ publicationStatus: 1, status: 1, featured: -1, displayOrder: 1 });
projectSchema.index({ corePillarIds: 1, publicationStatus: 1 });
projectSchema.index({ businessId: 1, publicationStatus: 1 });
projectSchema.index({ industryIds: 1, publicationStatus: 1 });
projectSchema.index({ title: "text", summary: "text", location: "text" });

export interface IProjectUpdate extends Document {
  projectId: Types.ObjectId;
  title: string;
  description: string;
  date: Date;
  constructionStage: string;
  verifiedProgressPercent?: number;
  photoIds: Types.ObjectId[];
  videoIds: Types.ObjectId[];
  publicationStatus: PublicationStatus;
  createdBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const projectUpdateSchema = new Schema<IProjectUpdate>(
  {
    projectId: { type: Schema.Types.ObjectId, ref: "Project", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    constructionStage: { type: String, required: true, trim: true },
    verifiedProgressPercent: { type: Number, min: 0, max: 100 },
    photoIds: [{ type: Schema.Types.ObjectId, ref: "Media" }],
    videoIds: [{ type: Schema.Types.ObjectId, ref: "Media" }],
    publicationStatus: { type: String, enum: PUBLICATION_STATUSES, default: "draft" },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, collection: "projectUpdates" }
);

projectUpdateSchema.index({ projectId: 1, publicationStatus: 1, date: -1 });

export const ProjectModel: Model<IProject> =
  (mongoose.models.Project as Model<IProject> | undefined) ??
  mongoose.model<IProject>("Project", projectSchema);
export const ProjectUpdateModel: Model<IProjectUpdate> =
  (mongoose.models.ProjectUpdate as Model<IProjectUpdate> | undefined) ??
  mongoose.model<IProjectUpdate>("ProjectUpdate", projectUpdateSchema);
