import type { UserRole } from "@rds/shared-types";
import type { Request } from "express";
import { logger } from "../config/logger.js";
import { AuditLogModel } from "../models/index.js";

export interface AuditEntryInput {
  req?: Request;
  actorId?: string;
  actorEmail?: string;
  actorRole?: UserRole;
  action: string;
  entityType: string;
  entityId?: string;
  outcome?: "success" | "failure";
  metadata?: Record<string, unknown>;
}

export async function recordAuditLog(entry: AuditEntryInput): Promise<void> {
  try {
    await AuditLogModel.create({
      actorId: entry.actorId ?? entry.req?.authUser?.id,
      actorEmail: entry.actorEmail ?? entry.req?.authUser?.email,
      actorRole: entry.actorRole ?? entry.req?.authUser?.role,
      action: entry.action,
      entityType: entry.entityType,
      entityId: entry.entityId,
      requestId: entry.req?.requestId,
      ip: entry.req?.ip,
      userAgent: entry.req?.header("user-agent"),
      outcome: entry.outcome ?? "success",
      metadata: entry.metadata,
    });
  } catch (err) {
    logger.warn({ err, action: entry.action }, "Failed to persist audit log");
  }
}
