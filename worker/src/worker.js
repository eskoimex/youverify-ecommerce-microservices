
require('dotenv').config();
const amqp = require('amqplib');
const mongoose = require('mongoose');
const Transaction = require('./models/transaction');
(async function start(){
  await mongoose.connect(process.env.MONGO_URI);
  const conn = await amqp.connect(process.env.RABBIT_URL);
  const ch = await conn.createChannel();
  await ch.assertQueue('transactions', { durable: true });
  console.log('Worker waiting for messages...');
  ch.consume('transactions', async (msg) => {
    if (!msg) return;
    try {
      const payload = JSON.parse(msg.content.toString());
      await Transaction.create({ customerId: payload.customerId, orderId: payload.orderId, productId: payload.productId, amount: payload.amount, createdAt: payload.createdAt || new Date() });
      ch.ack(msg);
    } catch (err) {
      console.error('Worker failed to process message', err);
      ch.ack(msg);
    }
  }, { noAck: false });
})().catch(err=>{ console.error('Worker start failed', err); process.exit(1); });
