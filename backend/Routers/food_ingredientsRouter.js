// Built-in modules
const express = require("express");

// Custom modules
const foodIngredientsController = require("./../controllers/food_ingredientsController");

const foodIngredientsRouter = express.Router();

foodIngredientsRouter
  .route("/")
  .get(foodIngredientsController.getFoodIngredients)
  .post(foodIngredientsController.createFoodIngredients)
  .delete(foodIngredientsController.deleteFoodIngredients);

// foodIngredientsRouter
//   .route("/:food_id")
//   .get(foodIngredientsController.getFoodIngredients)
//   .delete(foodIngredientsController.deleteFoodIngredients);

module.exports = foodIngredientsRouter;
