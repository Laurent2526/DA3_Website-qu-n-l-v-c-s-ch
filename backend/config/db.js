const mysql = require("mysql2");

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3307,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Kiểm tra kết nối ngay khi ứng dụng khởi động
pool.getConnection((err, connection) => {
  if (err) {
    console.error(">>> LỖI KẾT NỐI DATABASE (Kiểm tra lại User/Password/Port):", err.message);
  } else {
    console.log(">>> KẾT NỐI DATABASE THÀNH CÔNG!");
    connection.release();
  }
});

module.exports = pool;