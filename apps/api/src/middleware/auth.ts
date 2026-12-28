import type { UserRole } from "@rds/shared-types";
import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "./error-handler.js";

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  assignedBusinessIds: string[];
  assignedProjectIds: string[];
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      authUser?: AuthUser;
    }
  }
}

export const ROLE_PERMISSIONS: Record<UserRole, readonly string[]> = {
  super_admin: ["*"],
  group_admin: [
    "projects:read",
    "projects:write",
    "projects:publish",
    "projects:delete",
    "projectUpdates:write",
    "pillars:write",
    "businesses:write",
    "media:write",
    "pages:write",
    "stats:write",
    "articles:write",
    "inquiries:read",
    "inquiries:write",
    "seo:write",
    "audit:read",
  ],
  business_manager: [
    "projects:read",
    "projects:write",
    "projects:publish",
    "projectUpdates:write",
    "businesses:write",
    "media:write",
    "inquiries:read",
    "inquiries:write",
  ],
  project_manager: ["projects:read", "projects:write", "projectUpdates:write", "media:write"],
  content_editor: ["projects:read", "projects:write", "pages:write", "articles:write", "media:write"],
  marketing_manager: [
    "projects:read",
    "articles:write",
    "inquiries:read",
    "inquiries:write",
    "seo:write",
    "media:write",
  ],
};

export function hasPermission(role: UserRole, permission: string): boolean {
  const perms = ROLE_PERMISSIONS[role];
  return perms.includes("*") || perms.includes(permission);
}

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const cookieToken = req.cookies?.rds_access_token as string | undefined;
  const authHeader = req.header("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : undefined;
  const token = cookieToken ?? bearerToken;

  if (!token) {
    next(new AppError(401, "UNAUTHORIZED", "Authentication required"));
    return;
  }

  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as AuthUser;
    req.authUser = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
      assignedBusinessIds: decoded.assignedBusinessIds ?? [],
      assignedProjectIds: decoded.assignedProjectIds ?? [],
    };
    next();
  } catch {
    next(new AppError(401, "UNAUTHORIZED", "Invalid or expired session"));
  }
}

export function requirePermission(permission: string) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.authUser) {
      next(new AppError(401, "UNAUTHORIZED", "Authentication required"));
      return;
    }
    if (!hasPermission(req.authUser.role, permission)) {
      next(new AppError(403, "FORBIDDEN", "Insufficient permissions for this action"));
      return;
    }
    next();
  };
}

export function requireRoles(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.authUser) {
      next(new AppError(401, "UNAUTHORIZED", "Authentication required"));
      return;
    }
    if (!roles.includes(req.authUser.role)) {
      next(new AppError(403, "FORBIDDEN", "Insufficient role privileges"));
      return;
    }
    next();
  };
}
