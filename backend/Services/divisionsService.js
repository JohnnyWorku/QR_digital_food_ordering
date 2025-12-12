// Custom modules
const query = require("./../config/pool");
const divisionsQuery = require("./../Query/divisions.query");

exports.getAllDivisions = async () => {
  try {
    const rows = await query(divisionsQuery.SELECT_DIVISIONS);
    return rows;
  } catch (error) {
    console.log(error);
  }
};

exports.getDivisionById = async (division_id) => {
  try {
    const row = await query(divisionsQuery.SELECT_DIVISION, [division_id]);
    return row;
  } catch (error) {
    console.log(error);
  }
};

exports.createDivision = async (division_name) => {
  try {
    await query(divisionsQuery.CREATE_DIVISION, [division_name]);
  } catch (error) {
    console.log(error);
  }
};

exports.updateDivision = async (division_name, division_id) => {
  try {
    await query(divisionsQuery.UPDATE_DIVISION, [division_name, division_id]);
  } catch (error) {
    console.log(error);
  }
};

exports.deleteDivision = async (division_id) => {
  try {
    await query(divisionsQuery.DELETE_DIVISION, [division_id]);
  } catch (error) {
    console.log(error);
  }
};
