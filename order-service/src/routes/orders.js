
const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Order = require('../models/order');
const axios = require('axios');
/**
 * @swagger
 * components:
 *   schemas:
 *     Order:
 *       type: object
 *       properties:
 *         customerId: { type: string }
 *         productId: { type: string }
 *         amount: { type: number }
 *         orderId: { type: string }
 *         orderStatus: { type: string }
 */
/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create a new order
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customerId: { type: string }
 *               productId: { type: string }
 *               amount: { type: number }
 *     responses:
 *       201:
 *         description: order created
 */
router.post('/orders', [
  body('customerId').isString(),
  body('productId').isString(),
  body('amount').isNumeric()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { customerId, productId, amount } = req.body;
  const order = await Order.create({ customerId, productId, amount, status: 'pending' });

  // respond immediately
  res.status(201).json({ customerId, orderId: order._id, productId, orderStatus: order.status });

  // fire-and-forget to payment service
  const paymentUrl = process.env.PAYMENT_URL || 'http://payment-service:3004';
  axios.post(`${paymentUrl}/payments`, { customerId, orderId: order._id, productId, amount }).catch(err => console.error('Payment call failed', err.message || err));
});
module.exports = router;
