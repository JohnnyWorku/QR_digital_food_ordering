// Built-in modules
const url = require("url");

// Custom modules
const divisionsService = require("./../Services/divisionsService");

exports.getAllDivisions = async (req, res) => {
  try {
    const divisions = await divisionsService.getAllDivisions();
    res.status(200).json({
      message: "All Divisions",
      data: {
        divisions: divisions,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get divisions.",
      error: error.message,
    });
  }
};

exports.getDivisionById = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const division_id = +query.division_id;
    const division = await divisionsService.getDivisionById(division_id);
    res.status(200).json({
      message: `Division with id:${division_id}`,
      data: {
        division: division,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get division.",
      error: error.message,
    });
  }
};

exports.createDivision = async (req, res) => {
  try {
    const { division_name } = req.body;
    await divisionsService.createDivision(division_name);
    res.status(201).json({
      message: "Division created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create division.",
      error: error.message,
    });
  }
};

exports.updateDivision = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const division_id = +query.division_id;
    const { division_name } = req.body;
    await divisionsService.updateDivision(division_name, division_id);
    res.status(200).json({
      message: "Division updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update division.",
      error: error.message,
    });
  }
};

exports.deleteDivisions = async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const division_id = +query.division_id;
    await divisionsService.deleteDivision(division_id);
    res.status(200).json({
      message: "Division deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete division.",
      error: error.message,
    });
  }
};
