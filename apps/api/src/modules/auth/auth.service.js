import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ROLE_PERMISSIONS } from '@rds/shared';
import env from '../../config/env.js';
import User from '../../models/User.js';
import { AppError } from '../../utils/apiResponse.js';
import { recordAuditLog } from '../../utils/audit.js';
import { ACCESS_COOKIE_NAME, REFRESH_COOKIE_NAME } from '../../middleware/auth.js';

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;
const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function sha256(val) {
  return crypto.createHash('sha256').update(val).digest('hex');
}

function signAccessToken(user) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_TTL,
  });
}

function signRefreshToken(user, familyId) {
  return jwt.sign(
    { sub: user._id.toString(), familyId, jti: crypto.randomUUID() },
    env.JWT_REFRESH_SECRET,
    { expiresIn: env.JWT_REFRESH_TTL }
  );
}

function cookieOptions(httpOnly = true, maxAge = 15 * 60 * 1000) {
  return {
    httpOnly,
    secure: env.cookieSecure,
    sameSite: env.isProduction ? 'strict' : 'lax',
    path: '/',
    maxAge,
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  };
}

export function setAuthCookies(res, { accessToken, refreshToken }) {
  const csrfToken = crypto.randomBytes(24).toString('hex');
  res.cookie(ACCESS_COOKIE_NAME, accessToken, cookieOptions(true, 15 * 60 * 1000));
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, cookieOptions(true, REFRESH_TTL_MS));
  res.cookie(env.CSRF_COOKIE_NAME, csrfToken, cookieOptions(false, REFRESH_TTL_MS));
  return csrfToken;
}

export function clearAuthCookies(res) {
  const clearOpts = {
    path: '/',
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  };
  res.clearCookie(ACCESS_COOKIE_NAME, clearOpts);
  res.clearCookie(REFRESH_COOKIE_NAME, clearOpts);
  res.clearCookie(env.CSRF_COOKIE_NAME, clearOpts);
}

export async function loginUser({ email, password, req }) {
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    '+passwordHash +refreshTokens'
  );
  if (!user || !user.isActive) {
    await recordAuditLog({
      req,
      action: 'auth.login.failed',
      resourceType: 'User',
      summary: `Failed login attempt for ${email}`,
    });
    throw new AppError('Invalid email or password.', 401, 'INVALID_CREDENTIALS');
  }

  if (user.lockUntil && user.lockUntil > new Date()) {
    throw new AppError(
      'Account temporarily locked due to repeated failed attempts. Try again later.',
      423,
      'ACCOUNT_LOCKED'
    );
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    user.failedLoginAttempts = (user.failedLoginAttempts || 0) + 1;
    if (user.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
      user.lockUntil = new Date(Date.now() + LOCK_DURATION_MS);
    }
    await user.save();
    await recordAuditLog({
      req,
      actor: user,
      action: 'auth.login.failed',
      resourceType: 'User',
      resourceId: user._id,
      summary: 'Invalid password attempt',
    });
    throw new AppError('Invalid email or password.', 401, 'INVALID_CREDENTIALS');
  }

  const familyId = crypto.randomUUID();
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user, familyId);

  user.failedLoginAttempts = 0;
  user.lockUntil = null;
  user.lastLoginAt = new Date();
  // Prune expired refresh tokens and keep at most 10 active sessions
  const now = new Date();
  user.refreshTokens = [
    ...(user.refreshTokens || []).filter((t) => t.expiresAt > now && !t.revokedAt).slice(-9),
    {
      tokenHash: sha256(refreshToken),
      familyId,
      expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
    },
  ];
  await user.save();

  await recordAuditLog({
    req,
    actor: user,
    action: 'auth.login.success',
    resourceType: 'User',
    resourceId: user._id,
    summary: 'Admin user signed in',
  });

  return {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      permissions: ROLE_PERMISSIONS[user.role] || [],
    },
    accessToken,
    refreshToken,
  };
}

export async function rotateRefreshToken({ incomingRefreshToken, req }) {
  if (!incomingRefreshToken) {
    throw new AppError('Refresh token missing.', 401, 'REFRESH_MISSING');
  }

  let decoded;
  try {
    decoded = jwt.verify(incomingRefreshToken, env.JWT_REFRESH_SECRET);
  } catch {
    throw new AppError('Invalid or expired refresh token.', 401, 'REFRESH_INVALID');
  }

  const user = await User.findById(decoded.sub).select('+refreshTokens');
  if (!user || !user.isActive) {
    throw new AppError('User account unavailable.', 401, 'ACCOUNT_INACTIVE');
  }

  const incomingHash = sha256(incomingRefreshToken);
  const stored = (user.refreshTokens || []).find((t) => t.tokenHash === incomingHash);

  // Reuse detection: if token was already revoked or missing, revoke the entire token family
  if (!stored || stored.revokedAt || stored.expiresAt <= new Date()) {
    for (const item of user.refreshTokens || []) {
      if (item.familyId === decoded.familyId) {
        item.revokedAt = new Date();
      }
    }
    await user.save();
    await recordAuditLog({
      req,
      actor: user,
      action: 'auth.refresh.reuse_detected',
      resourceType: 'User',
      resourceId: user._id,
      summary: 'Refresh token reuse detected — revoked token family',
    });
    throw new AppError('Session compromised or expired. Please log in again.', 401, 'TOKEN_REUSE');
  }

  // Revoke used token and issue a fresh pair in the same family
  stored.revokedAt = new Date();
  const nextAccessToken = signAccessToken(user);
  const nextRefreshToken = signRefreshToken(user, stored.familyId);
  user.refreshTokens.push({
    tokenHash: sha256(nextRefreshToken),
    familyId: stored.familyId,
    expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
  });
  await user.save();

  return {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      permissions: ROLE_PERMISSIONS[user.role] || [],
    },
    accessToken: nextAccessToken,
    refreshToken: nextRefreshToken,
  };
}

export async function logoutUser({ incomingRefreshToken, req }) {
  if (incomingRefreshToken) {
    try {
      const decoded = jwt.verify(incomingRefreshToken, env.JWT_REFRESH_SECRET);
      const user = await User.findById(decoded.sub).select('+refreshTokens');
      if (user) {
        const hash = sha256(incomingRefreshToken);
        for (const item of user.refreshTokens || []) {
          if (item.tokenHash === hash || item.familyId === decoded.familyId) {
            item.revokedAt = new Date();
          }
        }
        await user.save();
      }
    } catch {
      // Ignore expired token during logout
    }
  }
  if (req?.user) {
    await recordAuditLog({
      req,
      action: 'auth.logout',
      resourceType: 'User',
      resourceId: req.user.id,
      summary: 'Admin user signed out',
    });
  }
}

export async function changeUserPassword({ userId, currentPassword, newPassword, req }) {
  const user = await User.findById(userId).select('+passwordHash +refreshTokens');
  if (!user) throw new AppError('User not found.', 404, 'NOT_FOUND');

  const valid = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!valid) throw new AppError('Current password is incorrect.', 400, 'INVALID_PASSWORD');

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  user.refreshTokens = [];
  await user.save();

  await recordAuditLog({
    req,
    action: 'auth.password.changed',
    resourceType: 'User',
    resourceId: user._id,
    summary: 'User updated password and invalidated active sessions',
  });
}
