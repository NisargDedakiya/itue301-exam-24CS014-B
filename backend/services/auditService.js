const AuditLog=require('../models/AuditLog');
exports.record=async({actor,action,entityType,entityId,metadata={}})=>AuditLog.create({actorId:actor.id,actorRole:actor.role,action,entityType,entityId:entityId?.toString(),metadata});
