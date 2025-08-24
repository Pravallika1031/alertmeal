const Meal = require("../models/Meal");

exports.addMeal = async (req, res) => {
  try {
    const { mealType, status } = req.body;
    const meal = new Meal({ mealType, status });
    await meal.save();
    res.status(201).json(meal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMeals = async (req, res) => {
  try {
    const meals = await Meal.find().sort({ timestamp: -1 });
    res.status(200).json(meals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
