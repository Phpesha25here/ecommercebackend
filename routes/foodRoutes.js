const express = require("express");
const router = express.Router();

const {
  addFood,
  getFoods
} = require("../controllers/foodController");


// GET ALL FOOD
router.get("/", getFoods);

// ADD FOOD
router.post("/add", addFood);

module.exports = router;