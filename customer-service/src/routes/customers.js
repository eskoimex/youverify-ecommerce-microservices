
const express = require('express');
const router = express.Router();
const Customer = require('../models/customer');
/**
 * @swagger
 * /customers:
 *   get:
 *     summary: List all customers
 *     responses:
 *       200:
 *         description: array of customers
 */
router.get('/', async (req, res) => {
  const list = await Customer.find();
  res.json(list);
});
module.exports = router;
