// Custom modules
const query = require("./../config/pool");
const ordersQuery = require("./../Query/orders.query");

// console.log("Query:", ordersQuery.CREATE_ORDER);

exports.getAllOrders = async () => {
  try {
    const rows = await query(ordersQuery.SELECT_ORDERS);
    return rows;
  } catch (error) {
    console.log(error);
  }
};

exports.getOrderById = async (order_id) => {
  try {
    const row = await query(ordersQuery.SELECT_ORDER, [order_id]);
    return row;
  } catch (error) {
    console.log(error);
  }
};

exports.createOrder = async (item_id, amount, unit_price, table_no) => {
  try {
    console.log("Creating order with parameters:", {
      item_id,
      amount,
      unit_price,
      table_no,
    }); // Debugging log

    await query(ordersQuery.CREATE_ORDER, [
      item_id,
      amount,
      unit_price,
      table_no,
    ]);
  } catch (error) {
    console.error("Error in createOrder:", error); // Debugging log
  }
};

// exports.createOrder = async (item_id, amount, unit_price, table_no) => {
//   try {
//     await query(ordersQuery.CREATE_ORDER, [
//       item_id,
//       amount,
//       unit_price,
//       table_no,
//     ]);
//   } catch (error) {
//     console.log(error);
//   }
// };

exports.updateOrder = async (
  item_id,
  amount,
  unit_price,
  table_no,
  order_id
) => {
  try {
    await query(ordersQuery.UPDATE_ORDER, [
      item_id,
      amount,
      unit_price,
      table_no,
      order_id,
    ]);
  } catch (error) {
    console.log(error);
  }
};

exports.deleteOrder = async (order_id) => {
  try {
    await query(ordersQuery.DELETE_ORDER, [order_id]);
  } catch (error) {
    console.log(error);
  }
};
