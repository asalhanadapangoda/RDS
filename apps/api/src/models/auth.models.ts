import { USER_ROLES, type UserRole } from "@rds/shared-types";
import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";

export interface IRole extends Document {
  name: UserRole;
  displayName: string;
  description: string;
  permissions: string[];
  createdAt: Date;
  updatedAt: Date;
}

const roleSchema = new Schema<IRole>(
  {
    name: { type: String, required: true, unique: true, enum: USER_ROLES },
    displayName: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    permissions: [{ type: String, required: true, trim: true }],
  },
  { timestamps: true, collection: "roles" }
);

export interface IRefreshTokenRecord {
  tokenHash: string;
  expiresAt: Date;
  createdAt: Date;
  userAgent?: string;
  ip?: string;
}

export interface IUser extends Document {
  email: string;
  fullName: string;
  passwordHash: string;
  role: UserRole;
  roleId?: Types.ObjectId;
  assignedBusinessIds: Types.ObjectId[];
  assignedProjectIds: Types.ObjectId[];
  isActive: boolean;
  mfaEnabled: boolean;
  mfaSecretEncrypted?: string;
  failedLoginAttempts: number;
  lockUntil?: Date;
  lastLoginAt?: Date;
  passwordResetTokenHash?: string;
  passwordResetExpiresAt?: Date;
  refreshTokens: IRefreshTokenRecord[];
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, required: true, enum: USER_ROLES, default: "content_editor" },
    roleId: { type: Schema.Types.ObjectId, ref: "Role" },
    assignedBusinessIds: [{ type: Schema.Types.ObjectId, ref: "Business" }],
    assignedProjectIds: [{ type: Schema.Types.ObjectId, ref: "Project" }],
    isActive: { type: Boolean, default: true },
    mfaEnabled: { type: Boolean, default: false },
    mfaSecretEncrypted: { type: String, select: false },
    failedLoginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date },
    lastLoginAt: { type: Date },
    passwordResetTokenHash: { type: String, select: false },
    passwordResetExpiresAt: { type: Date, select: false },
    refreshTokens: {
      type: [
        {
          tokenHash: { type: String, required: true },
          expiresAt: { type: Date, required: true },
          createdAt: { type: Date, default: Date.now },
          userAgent: { type: String },
          ip: { type: String },
        },
      ],
      default: [],
      select: false,
    },
  },
  { timestamps: true, collection: "users" }
);

userSchema.index({ role: 1, isActive: 1 });

export interface IAuditLog extends Document {
  actorId?: Types.ObjectId;
  actorEmail?: string;
  actorRole?: UserRole;
  action: string;
  entityType: string;
  entityId?: string;
  requestId?: string;
  ip?: string;
  userAgent?: string;
  outcome: "success" | "failure";
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

const auditLogSchema = new Schema<IAuditLog>(
  {
    actorId: { type: Schema.Types.ObjectId, ref: "User" },
    actorEmail: { type: String, trim: true },
    actorRole: { type: String, enum: USER_ROLES },
    action: { type: String, required: true, trim: true },
    entityType: { type: String, required: true, trim: true },
    entityId: { type: String, trim: true },
    requestId: { type: String, trim: true },
    ip: { type: String, trim: true },
    userAgent: { type: String, trim: true },
    outcome: { type: String, enum: ["success", "failure"], default: "success" },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: { createdAt: true, updatedAt: false }, collection: "auditLogs" }
);

auditLogSchema.index({ createdAt: -1 });
auditLogSchema.index({ actorId: 1, createdAt: -1 });
auditLogSchema.index({ entityType: 1, entityId: 1, createdAt: -1 });

export const RoleModel: Model<IRole> =
  (mongoose.models.Role as Model<IRole> | undefined) ?? mongoose.model<IRole>("Role", roleSchema);
export const UserModel: Model<IUser> =
  (mongoose.models.User as Model<IUser> | undefined) ?? mongoose.model<IUser>("User", userSchema);
export const AuditLogModel: Model<IAuditLog> =
  (mongoose.models.AuditLog as Model<IAuditLog> | undefined) ??
  mongoose.model<IAuditLog>("AuditLog", auditLogSchema);
