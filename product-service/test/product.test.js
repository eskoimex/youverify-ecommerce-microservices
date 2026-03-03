const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
let app, mongod;
beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongod.getUri();
  app = require("../src/server");
});
afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});
test("GET /products returns array", async () => {
  const res = await request(app).get("/products");
  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
});
