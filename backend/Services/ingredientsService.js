// Custom modules
const query = require("./../config/pool");
const ingredientsQuery = require("./../Query/ingredients.query");

exports.getAllIngredients = async () => {
  try {
    const rows = await query(ingredientsQuery.SELECT_INGREDIENTS);
    return rows;
  } catch (error) {
    console.log(error);
  }
};

exports.getIngredientById = async (ingredient_id) => {
  try {
    const row = await query(ingredientsQuery.SELECT_INGREDIENT, [
      ingredient_id,
    ]);
    return row;
  } catch (error) {
    console.log(error);
  }
};

exports.createIngredient = async (ingredient_name) => {
  try {
    await query(ingredientsQuery.CREATE_INGREDIENT, [ingredient_name]);
  } catch (error) {
    console.log(error);
  }
};

exports.updateIngredient = async (ingredient_name, ingredient_id) => {
  try {
    await query(ingredientsQuery.UPDATE_INGREDIENT, [
      ingredient_name,
      ingredient_id,
    ]);
  } catch (error) {
    console.log(error);
  }
};

exports.deleteIngredient = async (ingredient_id) => {
  try {
    await query(ingredientsQuery.DELETE_INGREDIENT, [ingredient_id]);
  } catch (error) {
    console.log(error);
  }
};
