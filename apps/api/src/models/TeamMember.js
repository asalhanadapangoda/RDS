import mongoose from 'mongoose';
import { CONTENT_STATUS_LIST, CONTENT_STATUSES } from '@rds/shared';

const teamMemberSchema = new mongoose.Schema(
  {
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, index: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    department: { type: String, trim: true, default: 'Leadership' },
    bio: { type: String, trim: true, default: '' },
    messageQuote: { type: String, trim: true, default: '' },
    photo: { type: mongoose.Schema.Types.ObjectId, ref: 'Media', default: null },
    isLeadership: { type: Boolean, default: false, index: true },
    displayOrder: { type: Number, default: 10 },
    status: { type: String, enum: CONTENT_STATUS_LIST, default: CONTENT_STATUSES.PUBLISHED },
  },
  { collection: 'teamMembers', timestamps: true }
);

teamMemberSchema.index({ companyId: 1, isLeadership: -1, displayOrder: 1 });

export default mongoose.model('TeamMember', teamMemberSchema);
