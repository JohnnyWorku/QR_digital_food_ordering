const adminsQuery = {
  SELECT_ADMINS: "SELECT * FROM admins",
  SELECT_ADMIN: "SELECT * FROM admins WHERE admin_id = ?",
  CREATE_ADMIN: "INSERT INTO admins(admin_name, admin_password) VALUES (?, ?)",
  UPDATE_ADMIN:
    "UPDATE admins SET admin_name = ?, admin_password = ? WHERE admin_id = ?",
  DELETE_ADMIN: "DELETE FROM admins WHERE admin_id = ?",
};

module.exports = adminsQuery;
