const mysql = require('mysql2/promise');
// require('dotenv').config();

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "St!@#20031901",
  database: "crud_ecom"
});

// test connection
const testConnection = async () => {
  try {
    const conn = await pool.getConnection();
    console.log('✅ MySQL Connected');
    conn.release();
  } catch (error) {
    console.error('DB Connection Failed:', error.message);

  }
};


module.exports = { pool, testConnection };