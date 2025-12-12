const divisionsQuery = {
  SELECT_DIVISIONS: "SELECT * FROM divisions",
  SELECT_DIVISION: "SELECT * FROM divisions WHERE division_id = ?",
  CREATE_DIVISION: "INSERT INTO divisions(division_name) VALUES (?)",
  UPDATE_DIVISION:
    "UPDATE divisions SET division_name = ? WHERE division_id = ?",
  DELETE_DIVISION: "DELETE FROM divisions WHERE division_id = ?",
};

module.exports = divisionsQuery;
