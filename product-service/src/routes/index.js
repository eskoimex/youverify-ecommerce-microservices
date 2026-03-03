
const express = require('express');
const router = express.Router();
const products = require('./products');
router.get('/health', (req,res)=>res.json({ok:true}));
router.use('/products', products);
module.exports = router;
