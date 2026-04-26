const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// 🔥 CREATE ORDER
router.post("/", async (req, res) => {
  try {
    const io = req.app.get("io");

    const order = new Order(req.body);
    await order.save();

    io.emit("newOrder", order); // 🔴 live send

    res.json(order);
  } catch (err) {
    res.status(500).send(err);
  }
});

// 🔥 GET ALL ORDERS
router.get("/", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

// 🔥 UPDATE STATUS
router.put("/status/:id", async (req, res) => {
  const io = req.app.get("io");

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  io.emit("statusUpdate", order); // 🔴 live update

  res.json(order);
});

module.exports = router;