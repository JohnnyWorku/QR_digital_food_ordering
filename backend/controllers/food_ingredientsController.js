// Built-in modules
const url = require("url");

// Custom module
const food_ingredientsService = require("./../Services/food_ingredientsService");

exports.getFoodIngredients = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const food_id = +query.food_id;
    const ingredients = await food_ingredientsService.getFoodIngredients(
      food_id
    );
    res.status(200).json({
      message: `Ingredients of food with id: ${food_id}`,
      data: {
        ingredients: ingredients,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: `Failed to get ingredients of food with id: ${food_id}`,
      error: error.message,
    });
  }
};

exports.createFoodIngredients = async (req, res) => {
  try {
    const { food_id, ingredient_id } = req.body;
    await food_ingredientsService.createFoodIngredients(food_id, ingredient_id);
    res.status(200).json({
      message: "Created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create",
      error: error.message,
    });
  }
};

exports.deleteFoodIngredients = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const food_id = +query.food_id;
    await food_ingredientsService.deleteFoodIngredients(food_id);
    res.status(200).json({
      message: "Deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "`Failed to delete",
      error: error.message,
    });
  }
};
