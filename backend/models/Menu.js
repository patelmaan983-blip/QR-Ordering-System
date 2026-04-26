const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
  item_name: String,
  price: Number,
  category: String,
  image_url: String,
  description: String,
  isAvailable: Boolean
});

module.exports = mongoose.model("Menu", menuSchema);