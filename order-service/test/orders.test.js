
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const nock = require('nock');
let app, mongod;
beforeAll(async () => { mongod = await MongoMemoryServer.create(); process.env.MONGO_URI = mongod.getUri(); app = require('../src/server'); });
afterAll(async () => { await mongoose.disconnect(); await mongod.stop(); });
it('creates order and calls payment service', async () => {
  const paymentUrl = 'http://payment-service:3004';
  nock(paymentUrl).post('/payments').reply(200, { ok: true });
  const res = await request(app).post('/orders').send({ customerId: 'c1', productId: 'p1', amount: 100 });
  expect(res.statusCode).toBe(201);
  expect(res.body).toHaveProperty('orderStatus', 'pending');
});
it('returns 400 for missing fields', async () => {
  const res = await request(app).post('/orders').send({ customerId: 'c1', amount: 100 });
  expect(res.statusCode).toBe(400);
});
