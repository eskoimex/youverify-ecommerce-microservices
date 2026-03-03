
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const routes = require('./routes/index');
const app = express();
app.use(cors()); app.use(express.json()); app.use('/', routes);
const swaggerSpec = swaggerJsdoc({ definition: { openapi: '3.0.0', info: { title: 'Payment Service', version: '1.0.0' } }, apis: ['./src/routes/*.js'] });
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
const PORT = process.env.PORT || 3004;
app.listen(PORT, ()=>console.log('Payment service listening', PORT));
module.exports = app;
