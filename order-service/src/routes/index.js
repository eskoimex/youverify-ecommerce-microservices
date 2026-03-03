
const express = require('express');
const router = express.Router();
const orders = require('./orders');
router.get('/health', (req,res)=>res.json({ok:true}));
router.use('/', orders);
module.exports = router;
