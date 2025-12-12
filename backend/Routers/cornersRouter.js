// Built-in modules
const express = require("express");

// Custom modules
const cornersController = require("../controllers/cornersController");

const cornersRouter = express.Router();

cornersRouter
  .route("/")
  .get((req, res) => {
    if (req.query.corner_id) {
      cornersController.getCornerById(req, res);
    } else {
      cornersController.getAllCorners(req, res);
    }
  })
  .post(cornersController.createCorner)
  .patch(cornersController.updateCorner)
  .delete(cornersController.deleteCorner);

// cornersRouter
//   .route("/:corner_id")
//   .get(cornersController.getCornerById)
//   .patch(cornersController.updateCorner)
//   .delete(cornersController.deleteCorner);

module.exports = cornersRouter;
