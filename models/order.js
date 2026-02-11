const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  userId: String,
  productId: String,
  months: Number,
  totalPrice: Number
});

module.exports = mongoose.model("Order", OrderSchema);
