// Custom modules
const query = require("./../config/pool");
const menuQuery = require("./../Query/menu.query");

exports.getAllItems = async () => {
  try {
    const rows = await query(menuQuery.SELECT_ITEMS);
    return rows;
  } catch (error) {
    console.log(error);
  }
};

exports.getItemById = async (item_id) => {
  try {
    const row = await query(menuQuery.SELECT_ITEM, [item_id]);
    return row;
  } catch (error) {
    console.log(error);
  }
};

exports.getItemsByCornerId = async (corner_id) => {
  try {
    const rows = await query(menuQuery.SELECT_ITEMS_BY_CORNER_ID, [corner_id]);
    return rows;
  } catch (error) {
    console.log(error);
  }
};

exports.createItem = async (
  corner_id,
  division_id,
  item_name,
  price,
  item_image_url
) => {
  try {
    await query(menuQuery.CREATE_ITEM, [
      corner_id,
      division_id,
      item_name,
      price,
      item_image_url,
    ]);
  } catch (error) {
    console.log(error);
  }
};

exports.updateItem = async (
  corner_id,
  division_id,
  item_name,
  price,
  item_image_url,
  item_id
) => {
  try {
    await query(menuQuery.UPDATE_ITEM, [
      corner_id,
      division_id,
      item_name,
      price,
      item_image_url,
      item_id,
    ]);
  } catch (error) {
    console.log(error);
  }
};

exports.deleteItem = async (item_id) => {
  try {
    await query(menuQuery.DELETE_ITEM, [item_id]);
  } catch (error) {
    console.log(error);
  }
};
