const Food = require("../models/Food");


// ADD FOOD
exports.addFood = async (req, res) => {
  try {

    const { name, price, category, image } = req.body;

    const food = new Food({
      name,
      price,
      category,
      image
    });

    await food.save();

    res.json({
      message: "Food added successfully",
      food
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET ALL FOOD
exports.getFoods = async (req, res) => {
  try {

    const foods = await Food.find();

    res.json(foods);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};