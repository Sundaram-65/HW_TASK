// config/db.js - MySQL database connection
const mysql = require('mysql2');

// Create a connection pool (better than single connection for production)
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

// Export as promise-based pool so we can use async/await
module.exports = pool.promise();
