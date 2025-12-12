// Built-in modules
const express = require("express");

// Custom modules
const divisionControllers = require("../controllers/divisionsController");

const divisionsRouter = express.Router();

divisionsRouter
  .route("/")
  .get((req, res) => {
    if (req.query.division_id) {
      divisionControllers.getDivisionById(req, res);
    } else {
      divisionControllers.getAllDivisions(req, res);
    }
  })
  .post(divisionControllers.createDivision);

// divisionsRouter
//   .route("/:division_id")
//   .get(divisionControllers.getDivisionById)
//   .patch(divisionControllers.updateDivision)
//   .delete(divisionControllers.deleteDivisions);

module.exports = divisionsRouter;
