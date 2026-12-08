const events=require('../events/appointmentEvents'); events.on('appointment-booked',p=>{console.log(`[REMINDER] start ${new Date().toISOString()} ${p.appointmentNo}`);setTimeout(()=>console.log(`[REMINDER] done ${new Date().toISOString()} ${p.appointmentNo}`),2000);});

