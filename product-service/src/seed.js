require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/product");
(async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const exists = await Product.findOne({ name: "Sample Product A" });
    if (!exists)
      await Product.create([
        {
          name: "Sample Product A",
          description: "Excellent product A",
          price: 4999,
          stock: 10,
        },
        {
          name: "Sample Product B",
          description: "Excellent product B",
          price: 9999,
          stock: 5,
        },
      ]);
    console.log("Product seed done");
  } catch (e) {
    console.error("Seed error", e);
  } finally {
    await mongoose.disconnect();
  }
})();
