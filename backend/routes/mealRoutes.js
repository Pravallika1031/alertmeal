const express = require("express");
const router = express.Router();
const mealController = require("../controllers/mealController");

router.post("/", mealController.addMeal);
router.get("/", mealController.getMeals);

module.exports = router;
