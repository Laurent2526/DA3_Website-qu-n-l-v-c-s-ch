const db = require("../config/db");

const Chapters = {
  // Lấy chương theo ID sách
  getByBook: (bookId, callback) => {
    db.query("SELECT * FROM chapters WHERE book_id = ?", [bookId], callback);
  },

  // Cập nhật chương
  update: (id, data, callback) => {
    db.query("UPDATE chapters SET ? WHERE chapter_id = ?", [data, id], callback);
  },

  // Xóa chương
  delete: (id, callback) => {
    db.query("DELETE FROM chapters WHERE chapter_id = ?", [id], callback);
  },
  
  getAll: (callback) => {
    db.query("SELECT * FROM chapters", callback);
  },
  create: (data, callback) => {
    db.query("INSERT INTO chapters SET ?", data, callback);
  }
};

module.exports = Chapters;