const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

// Get all food
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).send("Server error");
  }
});

// Add food
router.post("/", async (req, res) => {
  try {
    const { name, description, price, image } = req.body;
    const food = new Food({ name, description, price, image });
    await food.save();
    res.json(food);
  } catch (err) {
    res.status(500).send("Server error");
  }
});

module.exports = router;
