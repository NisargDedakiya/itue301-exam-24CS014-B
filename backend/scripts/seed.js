require('dotenv').config();
const connect=require('../config/db');
const Doctor=require('../models/Doctor');
const User=require('../models/User');
const bcrypt=require('bcrypt');

(async()=>{
  await connect();
  const password=await bcrypt.hash(process.env.SEED_PASSWORD||'MediSlot123!',10);
  const accounts=[
    {name:'Priya Patient',email:'patient1@example.com',phone:'9876543210',role:'patient'},
    {name:'Arjun Patient',email:'patient2@example.com',phone:'9876543211',role:'patient'},
    {name:'Dr Admin',email:'doctor@example.com',phone:'9876543212',role:'doctor'}
  ];
  for(const account of accounts) await User.updateOne({email:account.email},{$setOnInsert:{...account,password}},{upsert:true});
  const doctorUser=await User.findOne({email:'doctor@example.com'});
  const doctors=[
    {name:'Dr. Aditi Shah',specialization:'General Medicine',consultationFee:500,isAvailable:true},
    {name:'Dr. Rohan Mehta',specialization:'Dermatology',consultationFee:800,isAvailable:true},
    {name:'Dr. Kavya Patel',specialization:'Cardiology',consultationFee:1200,isAvailable:false}
  ];
  for(const doctor of doctors){
    const existing=await Doctor.findOne({name:doctor.name});
    await Doctor.updateOne({name:doctor.name},{$set:{...doctor,...(doctor.name==='Dr. Aditi Shah'?{userId:doctorUser._id}:{}),...(existing?.userId?{userId:existing.userId}:{})}},{upsert:true});
  }
  console.log(await Doctor.find({},'_id userId name isAvailable'));
  console.log('Accounts: patient1@example.com, patient2@example.com, doctor@example.com');
  process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
