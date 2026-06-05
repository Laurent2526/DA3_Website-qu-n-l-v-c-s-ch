const db = require("../config/db");

const Views = {
  getAll: (callback) => {
    db.query("SELECT * FROM views", callback);
  },
  create: (data, callback) => {
    db.query("INSERT INTO views SET ?", data, callback);
  },

  // THÊM HÀM LẤY SỐ LIỆU THỐNG KÊ
  getStats: (callback) => {
    // Tính tổng tất cả lượt đọc của toàn bộ sách trong hệ thống
    db.query("SELECT SUM(view_count) AS total_views FROM books", (err, results) => {
      if (err) return callback(err, null);
      // Trả về số lượng cụ thể, nếu NULL (chưa có lượt đọc) thì trả về 0
      const totalViews = results[0].total_views || 0;
      callback(null, { total_views: totalViews });
    });
  }
};

module.exports = Views;