
const request = require('supertest');
const app = require('../src/server');
describe('Payment service', () => {
  it('returns 400 for invalid body', async () => {
    const res = await request(app).post('/payments').send({ foo: 'bar' });
    expect(res.statusCode).toBe(400);
  });
});
