
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const Transaction = require('../src/models/transaction');
describe('Worker model', () => {
  let mongod;
  beforeAll(async () => { mongod = await MongoMemoryServer.create(); process.env.MONGO_URI = mongod.getUri(); await mongoose.connect(process.env.MONGO_URI); });
  afterAll(async () => { await mongoose.disconnect(); await mongod.stop(); });
  it('creates transaction document', async () => { const tx = await Transaction.create({ customerId:'c1', orderId:'o1', productId:'p1', amount:50 }); expect(tx.orderId).toBe('o1'); });
});
