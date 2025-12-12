// Built-in modules
const express = require("express");
const url = require("url");

// custom modules
const menuController = require("../controllers/menuController");

const menuRouter = express.Router();

menuRouter
  .route("/")
  .get((req, res) => {
    if (req.query.item_id) {
      menuController.getItemById(req, res);
    } else if (req.query.corner_id) {
      menuController.getItemsByCornerId(req, res);
    } else {
      menuController.getAllItems(req, res);
    }
  })
  .post(menuController.createItem)
  .patch(menuController.updateItem)
  .delete(menuController.deleteItem);

module.exports = menuRouter;
