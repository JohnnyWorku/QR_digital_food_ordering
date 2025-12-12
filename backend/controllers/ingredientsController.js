// Built-in modules
const url = require("url");

// Custom module
const ingredientsService = require("./../Services/ingredientsService");

exports.getAllIngredients = async (req, res) => {
  try {
    const ingredients = await ingredientsService.getAllIngredients();
    res.status(200).json({
      message: "All ingredients",
      data: {
        ingredients: ingredients,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get ingredients",
      error: error.message,
    });
  }
};

exports.getIngredientById = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const ingredient_id = +query.ingredient_id;
    const ingredient = await ingredientsService.getIngredientById(
      ingredient_id
    );
    res.status(200).json({
      message: `Ingredient with id: ${ingredient_id}`,
      data: {
        ingredient: ingredient,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: `Failed to get ingredient with id: ${ingredient_id}`,
      error: error.message,
    });
  }
};

exports.createIngredient = async (req, res) => {
  try {
    const { ingredient_name } = req.body;
    await ingredientsService.createIngredient(ingredient_name);
    res.status(201).json({
      message: "Ingredient created successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create ingredient",
      error: error.message,
    });
  }
};

exports.updateIngredient = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const ingredient_id = +query.ingredient_id;
    const { ingredient_name } = req.body;
    await ingredientsService.updateIngredient(ingredient_name, ingredient_id);
    res.status(200).json({
      message: "Ingredient updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update ingredient",
      error: error.message,
    });
  }
};

exports.deleteIngredient = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const ingredient_id = +query.ingredient_id;
    await ingredientsService.deleteIngredient(ingredient_id);
    res.status(200).json({
      message: "Ingredient deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete ingredient",
      error: error.message,
    });
  }
};
