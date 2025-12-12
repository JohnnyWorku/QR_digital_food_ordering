// Custom modules
const query = require("./../config/pool");
const food_ingredientsQuery = require("./../Query/food_ingredients.query");

exports.getFoodIngredients = async (food_id) => {
  try {
    const row = await query(food_ingredientsQuery.SELECT_FOOD_INGREDIENTS, [
      food_id,
    ]);
    return row;
  } catch (error) {
    console.log(error);
  }
};

exports.createFoodIngredients = async (food_id, ingredient_id) => {
  try {
    await query(food_ingredientsQuery.CREATE_FOOD_INGREDIENT, [
      food_id,
      ingredient_id,
    ]);
  } catch (error) {
    console.log(error);
  }
};

exports.deleteFoodIngredients = async (food_id) => {
  try {
    await query(food_ingredientsQuery.DELETE_FOOD_INGREDIENTS, [food_id]);
  } catch (error) {
    console.log(error);
  }
};
