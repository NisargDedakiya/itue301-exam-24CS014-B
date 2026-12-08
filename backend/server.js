require('dotenv').config();
const express=require('express');
const cors=require('cors');
const http=require('http');
const connectDB=require('./config/db');
require('./listeners/reminderListener');

const required=['MONGO_URI','JWT_SECRET'];
const missing=required.filter(key=>!process.env[key]);
if(missing.length){console.error(`Missing required environment variables: ${missing.join(', ')}`);process.exit(1)}

const app=express();
app.disable('x-powered-by');
app.use(require('./middleware/requestLogger'));
app.use(cors({origin:process.env.FRONTEND_ORIGIN||'http://localhost:5173'}));
app.use((req,res,next)=>{res.set({'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'strict-origin-when-cross-origin'});next()});
app.use(express.json({limit:'100kb'}));
app.get('/health',async(req,res)=>res.json({success:true,status:'ok',service:'medislot-api'}));
app.use('/api/v1/auth',require('./routes/authRoutes'));
app.use('/api/v1/doctors',require('./routes/doctorRoutes'));
app.use('/api/v1/appointments',require('./routes/appointmentRoutes'));
app.use('/api/v1/admin',require('./routes/adminRoutes'));
app.use(require('./middleware/notFound'));
app.use(require('./middleware/errorHandler'));

const port=process.env.PORT||5000;
let server;
connectDB().then(()=>{server=http.createServer(app);server.listen(port,()=>console.log(`MediSlot API listening on ${port}`));}).catch(e=>{console.error('Startup failed',e);process.exit(1)});
const shutdown=signal=>{console.log(`${signal} received, shutting down`);if(server)server.close(()=>process.exit(0));else process.exit(0)};
process.on('SIGTERM',()=>shutdown('SIGTERM'));process.on('SIGINT',()=>shutdown('SIGINT'));
