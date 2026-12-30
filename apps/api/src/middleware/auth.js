import jwt from 'jsonwebtoken';
import { hasPermission } from '@rds/shared';
import env from '../config/env.js';
import User from '../models/User.js';
import { AppError } from '../utils/apiResponse.js';

export const ACCESS_COOKIE_NAME = 'rds_access_token';
export const REFRESH_COOKIE_NAME = 'rds_refresh_token';

function extractAccessToken(req) {
  if (req.cookies?.[ACCESS_COOKIE_NAME]) {
    return { token: req.cookies[ACCESS_COOKIE_NAME], viaCookie: true };
  }
  const authHeader = req.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return { token: authHeader.slice(7).trim(), viaCookie: false };
  }
  return { token: null, viaCookie: false };
}

export async function requireAuth(req, _res, next) {
  try {
    const { token, viaCookie } = extractAccessToken(req);
    if (!token) {
      throw new AppError('Authentication required.', 401, 'UNAUTHORIZED');
    }

    let decoded;
    try {
      decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);
    } catch {
      throw new AppError('Session expired or invalid token.', 401, 'TOKEN_INVALID');
    }

    const user = await User.findById(decoded.sub).select('name email role isActive lastLoginAt');
    if (!user || !user.isActive) {
      throw new AppError('Account is inactive or unavailable.', 401, 'ACCOUNT_INACTIVE');
    }

    req.user = {
      id: user._id.toString(),
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
    req.authViaCookie = viaCookie;
    next();
  } catch (err) {
    next(err);
  }
}

export async function optionalAuth(req, _res, next) {
  const { token, viaCookie } = extractAccessToken(req);
  if (!token) return next();
  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);
    const user = await User.findById(decoded.sub).select('name email role isActive');
    if (user && user.isActive) {
      req.user = {
        id: user._id.toString(),
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      };
      req.authViaCookie = viaCookie;
    }
  } catch {
    // Ignore invalid optional tokens on public routes
  }
  return next();
}

export function requirePermission(permission) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401, 'UNAUTHORIZED'));
    }
    if (!hasPermission(req.user.role, permission)) {
      return next(
        new AppError('You do not have permission to perform this action.', 403, 'FORBIDDEN')
      );
    }
    return next();
  };
}

export function requireRoles(...roles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401, 'UNAUTHORIZED'));
    }
    if (!roles.includes(req.user.role)) {
      return next(new AppError('Insufficient role privileges.', 403, 'FORBIDDEN'));
    }
    return next();
  };
}

/**
 * Double-submit CSRF verification for cookie-authenticated state-changing requests.
 */
export function verifyCsrf(req, _res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }
  // Only enforce when authentication is cookie-based
  if (!req.authViaCookie) {
    return next();
  }
  const cookieToken = req.cookies?.[env.CSRF_COOKIE_NAME];
  const headerToken = req.get('x-csrf-token');
  if (!cookieToken || !headerToken || cookieToken !== headerToken) {
    return next(new AppError('Invalid or missing CSRF token.', 403, 'CSRF_INVALID'));
  }
  return next();
}
