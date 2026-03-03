
const express = require('express');
const router = express.Router();
const { publishToQueue } = require('../publisher/rabbitPublisher');
/**
 * @swagger
 * /payments:
 *   post:
 *     summary: Simulate a payment and publish transaction to RabbitMQ
 */
router.post('/payments', async (req, res) => {
  const { customerId, orderId, productId, amount } = req.body;
  if (!customerId || !orderId || !productId || typeof amount !== 'number') {
    return res.status(400).json({ message: 'customerId, orderId, productId and amount required' });
  }
  const rabbitUrl = process.env.RABBIT_URL || 'amqp://rabbitmq:5672';
  try {
    const message = { customerId, orderId, productId, amount, createdAt: new Date().toISOString() };
    await publishToQueue('transactions', message, rabbitUrl);
    return res.json({ queued: true });
  } catch (err) {
    console.error('Failed to publish payment', err);
    return res.status(500).json({ message: 'failed to queue transaction' });
  }
});
router.get('/health', (req,res)=>res.json({ok:true}));
module.exports = router;
