const mongoose = require("mongoose");
const TransactionSchema = new mongoose.Schema({
  customerId: String,
  orderId: String,
  productId: String,
  amount: Number,
  createdAt: { type: Date, default: Date.now },
});
module.exports = mongoose.model("Transaction", TransactionSchema);
