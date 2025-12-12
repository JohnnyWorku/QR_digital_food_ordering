const ingredientsQuery = {
  SELECT_FOOD_INGREDIENTS: "SELECT * FROM foods_ingredients WHERE food_id = ?",
  CREATE_FOOD_INGREDIENT:
    "INSERT INTO foods_ingredients(food_id, ingredient_id) VALUES (?, ?)",
  DELETE_FOOD_INGREDIENTS: "DELETE FROM foods_ingredients WHERE food_id = ?",
};

module.exports = ingredientsQuery;
