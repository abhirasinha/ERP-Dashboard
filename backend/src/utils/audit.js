import AuditLog from '../models/AuditLog.js';

export const logAudit = async ({ req, action, entity, entityId, before, after }) => {
  try {
    await AuditLog.create({
      actor: req.user?._id,
      action,
      entity,
      entityId: entityId?.toString(),
      before,
      after,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
    });
  } catch (err) {
    console.error('Audit log error:', err);
  }
};