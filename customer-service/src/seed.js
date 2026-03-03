
require('dotenv').config();
const mongoose = require('mongoose');
const Customer = require('./models/customer');
(async function seed(){
  try{
    await mongoose.connect(process.env.MONGO_URI);
    const exists = await Customer.findOne({ email: 'jane.doe@example.com' });
    if(!exists) await Customer.create({ name: 'Jane Doe', email: 'jane.doe@example.com' });
    console.log('Customer seed done');
  }catch(e){ console.error('Seed error', e); }finally{ await mongoose.disconnect(); }
})();
