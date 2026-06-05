const db = require("../config/db");

const Users = {
  getAll: (callback) => {
    db.query("SELECT * FROM users ORDER BY user_id DESC", callback);
  },
  
  create: (data, callback) => {
    db.query("INSERT INTO users SET ?", data, callback);
  },

  // THÊM HÀM UPDATE
  update: (id, data, callback) => {
    db.query("UPDATE users SET ? WHERE user_id = ?", [data, id], callback);
  },

  // THÊM HÀM DELETE
  delete: (id, callback) => {
    db.query("DELETE FROM users WHERE user_id = ?", [id], callback);
  }
};

module.exports = Users;