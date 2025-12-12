const cornersQuery = {
  SELECT_CORNERS: "SELECT * FROM corners",
  SELECT_CORNER: "SELECT * FROM corners WHERE corner_id = ?",
  CREATE_CORNER: "INSERT INTO corners(division_id, corner_name) VALUES (?, ?)",
  UPDATE_CORNER:
    "UPDATE corners SET division_id = ?, corner_name = ?, corner_image_url = ? WHERE corner_id = ?",
  DELETE_CORNER: "DELETE FROM corners WHERE corner_id = ?",
};

module.exports = cornersQuery;
