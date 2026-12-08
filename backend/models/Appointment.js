const mongoose=require('mongoose'); const {TIME_SLOTS,STATUSES}=require('../utils/constants');
const s=new mongoose.Schema({appointmentNo:{type:String,required:true,unique:true},patientId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},doctorId:{type:mongoose.Schema.Types.ObjectId,ref:'Doctor',required:true},date:{type:Date,required:true},timeSlot:{type:String,enum:TIME_SLOTS,required:true},visitType:{type:String,enum:['in-person','video'],default:'in-person'},fee:{type:Number,min:0,required:true},status:{type:String,enum:STATUSES,default:'booked'}},{timestamps:true,collection:'Appointment'});
s.index({doctorId:1,date:1,timeSlot:1}); s.index({patientId:1,date:-1}); s.index({doctorId:1,date:1,timeSlot:1},{unique:true,partialFilterExpression:{status:{$in:['booked','checked-in','in-consultation','completed']}},name:'active_doctor_slot_unique'});
module.exports=mongoose.model('Appointment',s);

