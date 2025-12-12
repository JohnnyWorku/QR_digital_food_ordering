const menuQuery = {
  SELECT_ITEMS: "SELECT * FROM menu",
  SELECT_ITEMS_BY_CORNER_ID: "SELECT * FROM menu WHERE corner_id = ?",
  SELECT_ITEM: "SELECT * FROM menu WHERE item_id = ?",
  CREATE_ITEM:
    "INSERT INTO menu(corner_id, division_id, item_name, price, item_image_url) VALUES (?, ?, ?, ?, ?)",
  UPDATE_ITEM:
    "UPDATE menu SET corner_id = ?, division_id = ?, item_name = ?, price = ?, item_image_url = ? WHERE item_id = ?",
  DELETE_ITEM: "DELETE FROM menu WHERE item_id = ?",
};

module.exports = menuQuery;
