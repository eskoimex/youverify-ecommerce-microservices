
const express = require('express');
const router = express.Router();
const customers = require('./customers');
router.get('/health', (req,res)=>res.json({ok:true}));
router.use('/customers', customers);
module.exports = router;
