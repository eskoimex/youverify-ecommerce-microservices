
# Ecommerce Microservices 

This archive contains 5 services:
- customer-service (3001)
- product-service (3002)
- order-service (3003)
- payment-service (3004)
- worker (no HTTP port, consumes RabbitMQ)

Stack:
- Node.js (18), Express, Mongoose, RabbitMQ (amqplib), MongoDB
- Docker + docker-compose with reproducible `npm install` installs (package-lock.json included)

Quick start:
1. Ensure Docker Desktop (or Docker Engine) is running.
2. From this folder run:
   ```bash
   docker-compose up --build
   ```
3. Visit services and Swagger UIs:
   - Customer: http://localhost:3001/api-docs
   - Product:  http://localhost:3002/api-docs
   - Order:    http://localhost:3003/api-docs
   - Payment:  http://localhost:3004/api-docs
   - RabbitMQ UI: http://localhost:15672 (guest/guest)

Testing:
- Each service contains Jest tests. To run tests locally (not in Docker):
  ```bash
  cd customer-service
  npm install
  npm install --save-dev jest ts-jest @types/jest
  npm install --save-dev supertest mongodb-memory-server
  npm test
  ```
  Repeat for other services.

Notes:
- Payment service is a stub for demo-only: it publishes transactions to RabbitMQ (queue: `transactions`) and does not process real payments.
- Order flow: Customer -> Order service (REST) -> creates order (pending) -> triggers Payment service -> Payment publishes message to RabbitMQ -> Worker consumes and persists transaction history.
