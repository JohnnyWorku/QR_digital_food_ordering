// Built-in modules
const url = require("url");

// Cusotom modules
const cornerService = require("./../Services/cornersService");

exports.getAllCorners = async (req, res) => {
  try {
    const corners = await cornerService.getAllCorners();
    res.status(200).json({
      message: "All corners",
      data: {
        corners: corners,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get corners.",
      error: error.message,
    });
  }
};

exports.getCornerById = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const corner_id = +query.corner_id;
    const corner = await cornerService.getCornerById(corner_id);
    res.status(200).json({
      message: `Corner with id:${corner_id}`,
      data: {
        corner: corner,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get corner.",
      error: error.message,
    });
  }
};

exports.createCorner = async (req, res) => {
  try {
    const { division_id, corner_name } = req.body;
    await cornerService.createCorner(division_id, corner_name);
    res.status(201).json({
      message: "Corner created successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create corner.",
      error: error.message,
    });
  }
};

exports.updateCorner = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const corner_id = +query.corner_id;
    const { division_id, corner_name } = req.body;
    await cornerService.updateCorner(
      division_id,
      corner_name,
      corner_image_url,
      corner_id
    );
    res.status(200).json({
      message: "Corner updated successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update corner.",
      error: error.message,
    });
  }
};

exports.deleteCorner = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const corner_id = +query.corner_id;
    await cornerService.deleteCorner(corner_id);
    res.status(200).json({
      message: "Corner deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete corner.",
      error: error.message,
    });
  }
};
