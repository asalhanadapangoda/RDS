import AuditLog from '../models/AuditLog.js';
import logger from '../config/logger.js';

export async function recordAuditLog({
  req,
  actor = null,
  action,
  resourceType,
  resourceId = null,
  summary = '',
  before = null,
  after = null,
}) {
  try {
    const user = actor || req?.user || null;
    await AuditLog.create({
      actorId: user?._id || user?.id || null,
      actorEmail: user?.email || 'system',
      actorRole: user?.role || 'system',
      action,
      resourceType,
      resourceId: resourceId ? String(resourceId) : null,
      summary,
      before,
      after,
      ipAddress: req?.ip || '',
      userAgent: req?.get?.('user-agent') || '',
      requestId: req?.requestId || '',
    });
  } catch (err) {
    logger.warn({ err, action, resourceType }, 'Failed to persist audit log entry');
  }
}
