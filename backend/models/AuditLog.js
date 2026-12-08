const mongoose=require('mongoose');
const auditSchema=new mongoose.Schema({actorId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},actorRole:{type:String,required:true},action:{type:String,required:true},entityType:{type:String,required:true},entityId:{type:String},metadata:{type:mongoose.Schema.Types.Mixed,default:{}}},{timestamps:true,collection:'AuditLog'});
auditSchema.index({createdAt:-1});
module.exports=mongoose.model('AuditLog',auditSchema);
