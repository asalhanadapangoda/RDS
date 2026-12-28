import { INQUIRY_STATUSES, type InquiryStatus } from "@rds/shared-types";
import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";

export interface IInquiry extends Document {
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  corePillarId?: Types.ObjectId;
  businessId?: Types.ObjectId;
  projectType: string;
  projectLocation: string;
  estimatedBudget?: string;
  expectedTimeline?: string;
  projectDescription: string;
  attachmentMediaIds: Types.ObjectId[];
  privacyConsent: boolean;
  status: InquiryStatus;
  internalNotes: Array<{
    note: string;
    authorId?: Types.ObjectId;
    createdAt: Date;
  }>;
  assignedTo?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const inquirySchema = new Schema<IInquiry>(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    companyName: { type: String, trim: true, maxlength: 160 },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    corePillarId: { type: Schema.Types.ObjectId, ref: "CorePillar" },
    businessId: { type: Schema.Types.ObjectId, ref: "Business" },
    projectType: { type: String, required: true, trim: true },
    projectLocation: { type: String, required: true, trim: true },
    estimatedBudget: { type: String, trim: true },
    expectedTimeline: { type: String, trim: true },
    projectDescription: { type: String, required: true, trim: true },
    attachmentMediaIds: [{ type: Schema.Types.ObjectId, ref: "Media" }],
    privacyConsent: { type: Boolean, required: true },
    status: { type: String, enum: INQUIRY_STATUSES, default: "new" },
    internalNotes: [
      {
        note: { type: String, required: true, trim: true },
        authorId: { type: Schema.Types.ObjectId, ref: "User" },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, collection: "inquiries" }
);

inquirySchema.index({ status: 1, createdAt: -1 });
inquirySchema.index({ businessId: 1, status: 1 });

export interface INavigation extends Document {
  location: "header" | "footer" | "mobile";
  items: Array<{
    label: string;
    href: string;
    order: number;
    hasMegaMenu?: boolean;
    megaMenuType?: "pillars" | "businesses";
    visible: boolean;
  }>;
  updatedBy?: Types.ObjectId;
}

const navigationSchema = new Schema<INavigation>(
  {
    location: { type: String, required: true, unique: true, enum: ["header", "footer", "mobile"] },
    items: [
      {
        label: { type: String, required: true, trim: true },
        href: { type: String, required: true, trim: true },
        order: { type: Number, required: true },
        hasMegaMenu: { type: Boolean, default: false },
        megaMenuType: { type: String, enum: ["pillars", "businesses"] },
        visible: { type: Boolean, default: true },
      },
    ],
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, collection: "navigation" }
);

export interface ISiteSettings extends Document {
  key: string;
  companyName: string;
  groupName: string;
  registeredOffice: string;
  workshopAddress: string;
  phone: string;
  email: string;
  registrationNumber: string;
  taxRegistrationNumber: string;
  bankingPartners: string[];
  socialLinks: Record<string, string>;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
}

const siteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, required: true, unique: true, default: "global" },
    companyName: { type: String, required: true, trim: true },
    groupName: { type: String, required: true, trim: true },
    registeredOffice: { type: String, required: true, trim: true },
    workshopAddress: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    registrationNumber: { type: String, trim: true },
    taxRegistrationNumber: { type: String, trim: true },
    bankingPartners: [{ type: String, trim: true }],
    socialLinks: { type: Schema.Types.Mixed, default: {} },
    defaultSeoTitle: { type: String, trim: true },
    defaultSeoDescription: { type: String, trim: true },
  },
  { timestamps: true, collection: "siteSettings" }
);

export interface IRedirect extends Document {
  sourcePath: string;
  destinationPath: string;
  statusCode: 301 | 308;
  isActive: boolean;
}

const redirectSchema = new Schema<IRedirect>(
  {
    sourcePath: { type: String, required: true, unique: true, trim: true },
    destinationPath: { type: String, required: true, trim: true },
    statusCode: { type: Number, enum: [301, 308], default: 301 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, collection: "redirects" }
);

export const InquiryModel: Model<IInquiry> =
  (mongoose.models.Inquiry as Model<IInquiry> | undefined) ??
  mongoose.model<IInquiry>("Inquiry", inquirySchema);
export const NavigationModel: Model<INavigation> =
  (mongoose.models.Navigation as Model<INavigation> | undefined) ??
  mongoose.model<INavigation>("Navigation", navigationSchema);
export const SiteSettingsModel: Model<ISiteSettings> =
  (mongoose.models.SiteSettings as Model<ISiteSettings> | undefined) ??
  mongoose.model<ISiteSettings>("SiteSettings", siteSettingsSchema);
export const RedirectModel: Model<IRedirect> =
  (mongoose.models.Redirect as Model<IRedirect> | undefined) ??
  mongoose.model<IRedirect>("Redirect", redirectSchema);
