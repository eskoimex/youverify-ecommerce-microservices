
const amqp = require('amqplib');
async function publishToQueue(queueName, message, rabbitUrl) {
  const conn = await amqp.connect(rabbitUrl);
  const ch = await conn.createChannel();
  await ch.assertQueue(queueName, { durable: true });
  ch.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), { persistent: true });
  await ch.close();
  await conn.close();
}
module.exports = { publishToQueue };
