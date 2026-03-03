require("dotenv").config();
const mongoose = require("mongoose");
(async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Order DB ready");
  } catch (e) {
    console.error("Seed error", e);
  } finally {
    await mongoose.disconnect();
  }
})();
