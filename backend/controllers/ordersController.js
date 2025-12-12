// Built-in modules
const url = require("url");

// Custom-modules
const ordersService = require("./../Services/ordersService");

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await ordersService.getAllOrders();
    res.status(200).json({
      message: "All Orders",
      data: {
        orders: orders,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get orders.",
      error: error.message,
    });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const order_id = +query.order_id;
    const order = await ordersService.getOrderById(order_id);
    res.status(200).json({
      message: `Order with id:${order_id}`,
      data: {
        order: order,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get order.",
      error: error.message,
    });
  }
};
exports.createOrder = async (req, res) => {
  try {
    const { items } = req.body;

    // Validate the request body
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Invalid request payload. 'items' must be a non-empty array.",
      });
    }

    // Log the received items
    console.log("Received items:", items);

    // Process each item
    for (const item of items) {
      const { item_id, amount, unit_price, table_no } = item;

      // Ensure all fields are present
      if (
        item_id === undefined ||
        amount === undefined ||
        unit_price === undefined ||
        table_no === undefined
      ) {
        return res.status(400).json({
          message:
            "Invalid request payload. All fields are required for each item.",
        });
      }

      await ordersService.createOrder(item_id, amount, unit_price, table_no);
    }

    res.status(201).json({ message: "Order created successfully." });
  } catch (error) {
    console.error("Failed to create order:", error); // Debugging log
    res.status(500).json({
      message: "Failed to create order.",
      error: error.message,
    });
  }
};

// exports.createOrder = async (req, res) => {
//   try {
//     const { item_id, amount, unit_price, table_no } = req.body;
//     await ordersService.createOrder(item_id, amount, unit_price, table_no);
//     res.status(201).json({ message: "Order created successfully." });
//   } catch (error) {
//     res.status(500).json({
//       message: "Failed to create order.",
//       error: error.message,
//     });
//   }
// };

exports.updateOrder = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const order_id = +query.order_id;
    const { item_id, amount, unit_price, table_no } = req.body;
    await ordersService.updateOrder(
      item_id,
      amount,
      unit_price,
      table_no,
      order_id
    );
    res.status(200).json({
      message: "Order updated successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update order.",
      error: error.message,
    });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const order_id = +query.order_id;
    await ordersService.deleteOrder(order_id);
    res.status(200).json({
      message: "Order deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete order.",
      error: error.message,
    });
  }
};
