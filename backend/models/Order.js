const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  table_number: Number,
  items: Array,
  total_amount: Number,

  status: {
    type: String,
    default: "Placed"
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);