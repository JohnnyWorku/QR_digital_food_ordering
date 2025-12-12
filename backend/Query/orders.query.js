const ordersQuery = {
  SELECT_ORDERS: "SELECT * FROM orders",
  SELECT_ORDER: "SELECT * FROM orders WHERE order_id = ?",
  CREATE_ORDER:
    "INSERT INTO orders(item_id, amount, unit_price, table_no) VALUES (?, ?, ?, ?)",
  UPDATE_ORDER:
    "UPDATE orders SET item_id = ?, amount = ?, unit_price = ?, table_no = ? WHERE order_id = ?",
  DELETE_ORDER: "DELETE FROM orders WHERE order_id = ?",
};

module.exports = ordersQuery;
