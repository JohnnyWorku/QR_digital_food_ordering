// Built-in module
const express = require("express");

// Custom module
const ingredientsController = require("./../controllers/ingredientsController");

const ingredientsRouter = express.Router();

ingredientsRouter
  .route("/")
  .get((req, res) => {
    if (req.query.ingredient_id) {
      ingredientsController.getIngredientById(req, res);
    } else {
      ingredientsController.getAllIngredients(req, res);
    }
  })
  .post(ingredientsController.createIngredient)
  .patch(ingredientsController.updateIngredient)
  .delete(ingredientsController.deleteIngredient);

// ingredientsRouter
//   .route("/:ingredient_id")
//   .get(ingredientsController.getIngredientById)
//   .patch(ingredientsController.updateIngredient)
//   .delete(ingredientsController.deleteIngredient);

module.exports = ingredientsRouter;
