// Built-in module
const express = require("express");

// Custom modules
const ordersController = require("../controllers/ordersController");

const ordersRouter = express.Router();

ordersRouter
  .route("/")
  .get((req, res) => {
    if (req.query.order_id) {
      ordersController.getOrderById(req, res);
    } else {
      ordersController.getAllOrders(req, res);
    }
  })
  .post(ordersController.createOrder)
  .patch(ordersController.updateOrder)
  .delete(ordersController.deleteOrder);

// ordersRouter
//   .route("/:order_id")
//   .get(ordersController.getOrderById)
//   .patch(ordersController.updateOrder)
//   .delete(ordersController.deleteOrder);

module.exports = ordersRouter;
