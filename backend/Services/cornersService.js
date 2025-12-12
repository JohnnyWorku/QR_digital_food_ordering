// Custom modules
const query = require("./../config/pool");
const cornersQuery = require("./../Query/corners.query");

exports.getAllCorners = async () => {
  try {
    const rows = query(cornersQuery.SELECT_CORNERS);
    return rows;
  } catch (error) {
    console.log(error);
  }
};

exports.getCornerById = async (corner_id) => {
  try {
    const row = await query(cornersQuery.SELECT_CORNER, [corner_id]);
    return row;
  } catch (error) {
    console.log(error);
  }
};

exports.createCorner = async (division_id, corner_name) => {
  try {
    await query(cornersQuery.CREATE_CORNER, [division_id, corner_name]);
  } catch (error) {
    console.log(error);
  }
};

exports.updateCorner = async (division_id, corner_name, corner_id) => {
  try {
    await query(cornersQuery.UPDATE_CORNER, [
      division_id,
      corner_name,
      corner_id,
    ]);
  } catch (error) {
    console.log(error);
  }
};

exports.deleteCorner = async (corner_id) => {
  try {
    await query(cornersQuery.DELETE_CORNER, [corner_id]);
  } catch (error) {
    console.log(error);
  }
};
