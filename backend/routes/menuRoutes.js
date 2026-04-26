const express = require("express");
const router = express.Router();
const Menu = require("../models/Menu");

// GET menu
router.get("/", async (req, res) => {
  const menu = await Menu.find();
  res.json(menu);
});

// ADD item
router.post("/", async (req, res) => {
  const newItem = new Menu(req.body);
  await newItem.save();
  res.json(newItem);
});

// DELETE item
router.delete("/:id", async (req, res) => {
  await Menu.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted ✅" });
});

module.exports = router;