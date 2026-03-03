
How to run (Docker):
1. docker-compose up --build
2. Wait for containers to be ready. Check logs:
   docker-compose logs -f order-service

Testing (per service):
cd order-service
npm ci
npm test

Verifying flow with curl:
1. Get seeded customer id (example):
   curl http://localhost:3001/customers
2. Get seeded product id:
   curl http://localhost:3002/products
3. Place order (replace ids):
   curl -X POST http://localhost:3003/orders -H 'Content-Type: application/json' -d '{"customerId":"<id>","productId":"<id>","amount":100}'
4. Check transactions collection in MongoDB (use mongosh):
   docker exec -it <mongo-container-id> mongosh ecommerce --eval "db.transactions.find().pretty()"
