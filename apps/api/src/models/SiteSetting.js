import mongoose from 'mongoose';
import { faqItemSubSchema, seoSubSchema } from './sharedSchemas.js';

const verifiedStatSubSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    value: { type: Number, required: true },
    prefix: { type: String, default: '' },
    suffix: { type: String, default: '' },
    unit: { type: String, trim: true, default: '' },
    sourceNote: { type: String, trim: true, default: '' },
    visible: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 10 },
  },
  { _id: false }
);

const siteSettingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'global' },
    siteName: { type: String, required: true, default: 'RDS Group of Companies' },
    defaultTagline: { type: String, default: 'Engineering Strength. Building Excellence.' },
    heroConfig: {
      eyebrow: { type: String, default: 'RDS Group of Companies · Sri Lanka' },
      headline: { type: String, default: 'ENGINEERING STRENGTH.\nBUILDING EXCELLENCE.' },
      subheadline: {
        type: String,
        default:
          'Integrated engineering, steel construction and interior solutions, delivered with precision and purpose.',
      },
      primaryCtaLabel: { type: String, default: 'Explore Projects' },
      primaryCtaHref: { type: String, default: '/projects' },
      secondaryCtaLabel: { type: String, default: 'Request a Proposal' },
      secondaryCtaHref: { type: String, default: '/contact' },
      heroMedia: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', default: null },
    },
    verifiedStats: { type: [verifiedStatSubSchema], default: [] },
    globalContact: {
      registeredOffice: { type: String, default: '' },
      workshopAddress: { type: String, default: '' },
      phone: { type: String, default: '' },
      phoneE164: { type: String, default: '' },
      email: { type: String, default: '' },
      aveloraPhone: { type: String, default: '' },
      aveloraEmail: { type: String, default: '' },
    },
    socialLinks: {
      type: [
        {
          platform: { type: String, required: true, trim: true },
          url: { type: String, required: true, trim: true },
          visible: { type: Boolean, default: true },
        },
      ],
      default: [],
    },
    aeoFaqs: { type: [faqItemSubSchema], default: [] },
    seoDefaults: { type: seoSubSchema, default: () => ({}) },
    routeSeoOverrides: {
      type: [
        {
          route: { type: String, required: true, trim: true },
          title: { type: String, trim: true, default: '' },
          description: { type: String, trim: true, default: '' },
          ogImage: { type: String, trim: true, default: '' },
          noIndex: { type: Boolean, default: false },
        },
      ],
      default: [],
    },
    maintenanceMode: { type: Boolean, default: false },
  },
  { collection: 'siteSettings', timestamps: true }
);

export default mongoose.model('SiteSetting', siteSettingSchema);
