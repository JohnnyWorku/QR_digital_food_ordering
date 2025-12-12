// Built-in modules
const url = require("url");

// Custom modules
const adminsService = require("./../Services/adminsService");

exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await adminsService.getAllAdmins();
    res.status(200).json({
      message: "All Admins",
      data: {
        admins: admins,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get admins.",
      error: error.message,
    });
  }
};

exports.getAdminById = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const admin_id = +query.admin_id;
    const admin = await adminsService.getAdminById(admin_id);
    res.status(200).json({
      message: `Admin with id:${admin_id}`,
      data: {
        admin: admin,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get admin.",
      error: error.message,
    });
  }
};

exports.createAdmin = async (req, res) => {
  try {
    const { admin_name, admin_password } = req.body;
    await adminsService.createAdmin(admin_name, admin_password);
    res.status(201).json({
      message: "Admin create successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create admin.",
      error: error.message,
    });
  }
};

exports.updateAdmin = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const admin_id = +query.admin_id;
    const { admin_name, admin_password } = req.body;
    await adminsService.updateAdmin(admin_name, admin_password, admin_id);
    res.status(200).json({
      message: "Admin updated successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update admin.",
      error: error.message,
    });
  }
};

exports.deleteAdmin = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const admin_id = +query.admin_id;
    await adminsService.deleteAdmin(admin_id);
    res.status(200).json({
      message: "Admin deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete admin.",
      error: error.message,
    });
  }
};
