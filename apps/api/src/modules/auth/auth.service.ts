import crypto from "node:crypto";
import argon2 from "argon2";
import type { Request } from "express";
import jwt, { type SignOptions } from "jsonwebtoken";
import mongoose from "mongoose";
import { Resend } from "resend";
import { env } from "../../config/env.js";
import { logger } from "../../config/logger.js";
import type { AuthUser } from "../../middleware/auth.js";
import { AppError } from "../../middleware/error-handler.js";
import { UserModel, type IUser } from "../../models/index.js";
import { recordAuditLog } from "../../utils/audit.js";

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;
const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export async function hashPassword(password: string): Promise<string> {
  return argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 65536,
    timeCost: 3,
    parallelism: 1,
  });
}

export async function verifyPassword(hash: string, password: string): Promise<boolean> {
  return argon2.verify(hash, password);
}

function buildAuthPayload(user: IUser): AuthUser {
  return {
    id: user._id.toString(),
    email: user.email,
    role: user.role,
    assignedBusinessIds: user.assignedBusinessIds.map((id) => id.toString()),
    assignedProjectIds: user.assignedProjectIds.map((id) => id.toString()),
  };
}

function signAccessToken(payload: AuthUser): string {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_TTL as SignOptions["expiresIn"],
  });
}

export async function loginWithEmailPassword(
  email: string,
  password: string,
  req: Request
): Promise<{ accessToken: string; refreshToken: string; user: AuthUser }> {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await UserModel.findOne({ email: normalizedEmail }).select(
    "+passwordHash +refreshTokens"
  );

  if (!user || !user.isActive) {
    await recordAuditLog({
      req,
      actorEmail: normalizedEmail,
      action: "auth.login",
      entityType: "user",
      outcome: "failure",
      metadata: { reason: "invalid_credentials_or_inactive" },
    });
    throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");
  }

  if (user.lockUntil && user.lockUntil.getTime() > Date.now()) {
    throw new AppError(
      423,
      "ACCOUNT_LOCKED",
      "Account temporarily locked due to repeated failed login attempts. Try again later."
    );
  }

  const valid = await verifyPassword(user.passwordHash, password);
  if (!valid) {
    user.failedLoginAttempts += 1;
    if (user.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
      user.lockUntil = new Date(Date.now() + LOCK_DURATION_MS);
    }
    await user.save();

    await recordAuditLog({
      req,
      actorId: user.id,
      actorEmail: user.email,
      actorRole: user.role,
      action: "auth.login",
      entityType: "user",
      entityId: user.id,
      outcome: "failure",
      metadata: { failedLoginAttempts: user.failedLoginAttempts },
    });
    throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");
  }

  const payload = buildAuthPayload(user);
  const accessToken = signAccessToken(payload);
  const refreshToken = crypto.randomBytes(48).toString("hex");
  const refreshHash = hashToken(refreshToken);

  const now = new Date();
  user.failedLoginAttempts = 0;
  user.lockUntil = undefined;
  user.lastLoginAt = now;
  user.refreshTokens = [
    ...user.refreshTokens.filter((t: { expiresAt: Date }) => t.expiresAt > now).slice(-4),
    {
      tokenHash: refreshHash,
      expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
      createdAt: now,
      userAgent: req.header("user-agent"),
      ip: req.ip,
    },
  ];
  await user.save();

  await recordAuditLog({
    req,
    actorId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    action: "auth.login",
    entityType: "user",
    entityId: user.id,
    outcome: "success",
  });

  return { accessToken, refreshToken, user: payload };
}

export async function rotateRefreshToken(
  rawRefreshToken: string,
  req: Request
): Promise<{ accessToken: string; refreshToken: string; user: AuthUser }> {
  const tokenHash = hashToken(rawRefreshToken);
  const user = await UserModel.findOne({
    "refreshTokens.tokenHash": tokenHash,
    isActive: true,
  }).select("+refreshTokens");

  if (!user) {
    throw new AppError(401, "INVALID_REFRESH_TOKEN", "Invalid or expired refresh token");
  }

  const now = new Date();
  const matching = user.refreshTokens.find(
    (t: { tokenHash: string; expiresAt: Date }) => t.tokenHash === tokenHash && t.expiresAt > now
  );
  if (!matching) {
    throw new AppError(401, "INVALID_REFRESH_TOKEN", "Invalid or expired refresh token");
  }

  const payload = buildAuthPayload(user);
  const accessToken = signAccessToken(payload);
  const newRefreshToken = crypto.randomBytes(48).toString("hex");

  user.refreshTokens = [
    ...user.refreshTokens.filter(
      (t: { tokenHash: string; expiresAt: Date }) =>
        t.tokenHash !== tokenHash && t.expiresAt > now
    ),
    {
      tokenHash: hashToken(newRefreshToken),
      expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
      createdAt: now,
      userAgent: req.header("user-agent"),
      ip: req.ip,
    },
  ];
  await user.save();

  return { accessToken, refreshToken: newRefreshToken, user: payload };
}

export async function revokeRefreshToken(rawRefreshToken: string | undefined, req: Request): Promise<void> {
  if (!rawRefreshToken) {
    return;
  }
  const tokenHash = hashToken(rawRefreshToken);
  await UserModel.updateOne(
    { "refreshTokens.tokenHash": tokenHash },
    { $pull: { refreshTokens: { tokenHash } } }
  );

  await recordAuditLog({
    req,
    action: "auth.logout",
    entityType: "user",
    entityId: req.authUser?.id,
    outcome: "success",
  });
}

export async function requestPasswordReset(email: string, req: Request): Promise<void> {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await UserModel.findOne({ email: normalizedEmail, isActive: true });
  if (!user) {
    return;
  }

  const rawToken = crypto.randomBytes(32).toString("hex");
  user.passwordResetTokenHash = hashToken(rawToken);
  user.passwordResetExpiresAt = new Date(Date.now() + 30 * 60 * 1000);
  await user.save();

  if (env.RESEND_API_KEY) {
    try {
      const resend = new Resend(env.RESEND_API_KEY);
      await resend.emails.send({
        from: "RDS Group CMS <noreply@rdsgroup.lk>",
        to: user.email,
        subject: "RDS Group CMS — Password Reset Request",
        text: `Use this reset token within 30 minutes to reset your password: ${rawToken}`,
      });
    } catch (err) {
      logger.warn({ err, userId: user._id.toString() }, "Failed to send password reset email");
    }
  }

  await recordAuditLog({
    req,
    actorId: user._id.toString(),
    actorEmail: user.email,
    actorRole: user.role,
    action: "auth.password_reset_requested",
    entityType: "user",
    entityId: user._id.toString(),
  });
}

export async function confirmPasswordReset(
  rawToken: string,
  newPassword: string,
  req: Request
): Promise<void> {
  const tokenHash = hashToken(rawToken);
  const user = await UserModel.findOne({
    passwordResetTokenHash: tokenHash,
    passwordResetExpiresAt: mongoose.trusted({ $gt: new Date() }),
    isActive: true,
  }).select("+passwordHash +refreshTokens +passwordResetTokenHash +passwordResetExpiresAt");

  if (!user) {
    throw new AppError(400, "INVALID_RESET_TOKEN", "Reset token is invalid or has expired");
  }

  user.passwordHash = await hashPassword(newPassword);
  user.passwordResetTokenHash = undefined;
  user.passwordResetExpiresAt = undefined;
  user.failedLoginAttempts = 0;
  user.lockUntil = undefined;
  user.refreshTokens = [];
  await user.save();

  await recordAuditLog({
    req,
    actorId: user._id.toString(),
    actorEmail: user.email,
    actorRole: user.role,
    action: "auth.password_reset_completed",
    entityType: "user",
    entityId: user._id.toString(),
  });
}
