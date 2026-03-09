const express = require("express");
const router = express.Router();
const Order = require("../models/Order");


// PLACE ORDER
router.post("/place", async (req, res) => {
  try {

    const { userEmail, items, totalAmount } = req.body;

    const newOrder = new Order({
      userEmail,
      items,
      totalAmount
    });

    await newOrder.save();

    res.json({
      message: "Order placed successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// GET ALL ORDERS
router.get("/all", async (req, res) => {
  try {

    const orders = await Order.find();

    res.json(orders);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;