const ingredientsQuery = {
  SELECT_INGREDIENTS: "SELECT * FROM ingredients",
  SELECT_INGREDIENT: "SELECT * FROM ingredients WHERE ingredient_id = ?",
  CREATE_INGREDIENT: "INSERT INTO ingredients(ingredient_name) VALUES (?)",
  UPDATE_INGREDIENT:
    "UPDATE ingredients SET ingredient_name = ? WHERE ingredient_id = ?",
  DELETE_INGREDIENT: "DELETE FROM ingredients WHERE ingredient_id = ?",
};

module.exports = ingredientsQuery;
