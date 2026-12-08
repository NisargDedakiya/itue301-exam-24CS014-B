const mongoose = require('mongoose');
async function connectDB() { await mongoose.connect(process.env.MONGO_URI); await Promise.all(Object.values(mongoose.models).map(m => m.init())); console.log('MongoDB connected'); }
module.exports = connectDB;

