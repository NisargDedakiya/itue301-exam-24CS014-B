function normalizeDate(value){ const [y,m,d]=value.split('-').map(Number); return new Date(Date.UTC(y,m-1,d)); }
function appointmentNumber(){ return `MS-${Date.now()}-${Math.floor(100000+Math.random()*900000)}`; }
module.exports={normalizeDate,appointmentNumber};

