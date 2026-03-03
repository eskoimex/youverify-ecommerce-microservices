const mongoose = require("mongoose");
const OrderSchema = new mongoose.Schema(
  {
    customerId: { type: String, required: true },
    productId: { type: String, required: true },
    amount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Order", OrderSchema);
