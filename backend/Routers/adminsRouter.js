// Built-in modules
const express = require("express");

// Custom modules
const adminsController = require("../controllers/adminsController");

const adminsRouter = express.Router();

adminsRouter
  .route("/")
  .get((req, res) => {
    if (req.query.admin_id) {
      adminsController.getAdminById(req, res);
    } else {
      adminsController.getAllAdmins(req, res);
    }
  })
  .post(adminsController.createAdmin)
  .patch(adminsController.updateAdmin)
  .delete(adminsController.deleteAdmin);

// adminsRouter
//   .route("/:admin_id")
//   .get(adminsController.getAdminById)
//   .patch(adminsController.updateAdmin)
//   .delete(adminsController.deleteAdmin);

module.exports = adminsRouter;
