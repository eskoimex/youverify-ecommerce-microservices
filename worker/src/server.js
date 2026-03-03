require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const logger = require('./utils/logger');
const routes = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/', routes);

const PORT = process.env.PORT || 0;
const MONGO = process.env.MONGO_URI || 'mongodb://mongo:27017/ecommerce';

mongoose.connect(MONGO)
  .then(() => app.listen(PORT, () => logger.info('worker listening on %s', PORT)))
  .catch(err => { logger.error('worker DB fail', err); process.exit(1); });

module.exports = app;
