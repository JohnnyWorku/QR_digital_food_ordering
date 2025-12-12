// Custom modules
const query = require("./../config/pool");
const adminsQuery = require("./../Query/admins.query");

exports.getAllAdmins = async () => {
  try {
    const rows = await query(adminsQuery.SELECT_ADMINS);
    return rows;
  } catch (error) {
    console.log(error);
  }
};

exports.getAdminById = async (admin_id) => {
  try {
    const row = await query(adminsQuery.SELECT_ADMIN, [admin_id]);
    return row;
  } catch (error) {
    console.log(error);
  }
};

exports.createAdmin = async (admin_name, admin_password) => {
  try {
    await query(adminsQuery.CREATE_ADMIN, [admin_name, admin_password]);
  } catch (error) {
    console.log(error);
  }
};

exports.updateAdmin = async (admin_name, admin_password, admin_id) => {
  try {
    await query(adminsQuery.UPDATE_ADMIN, [
      admin_name,
      admin_password,
      admin_id,
    ]);
  } catch (error) {
    console.log(error);
  }
};

exports.deleteAdmin = async (admin_id) => {
  try {
    await query(adminsQuery.DELETE_ADMIN, [admin_id]);
  } catch (error) {
    console.log(error);
  }
};
