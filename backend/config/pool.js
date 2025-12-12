const mysql = require("mysql2/promise");
const dotenv = require("dotenv");

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT, 50),
});

// Checking if the connection is working or not
pool
  .getConnection()
  .then(() => console.log("Database connection successful"))
  .catch((err) => console.error("Database connection error:", err));

const query = async (sql, params = []) => {
  try {
    const [rows] = await pool.execute(sql, params); // Destructure correctlly
    return rows; // Return rows only
  } catch (error) {
    console.error("Database query error:", error);
    throw error;
  }
};

module.exports = query;
