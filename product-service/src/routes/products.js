
const express = require('express');
const router = express.Router();
const Product = require('../models/product');
/**
 * @swagger
 * /products:
 *   get:
 *     summary: List all products
 *     responses:
 *       200:
 *         description: array of products
 */
router.get('/', async (req, res) => {
  const list = await Product.find();
  res.json(list);
});
module.exports = router;
