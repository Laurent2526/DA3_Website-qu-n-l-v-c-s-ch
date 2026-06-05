const db = require("../config/db");

const Books = {
  getAll: (callback) => {
    db.query("SELECT * FROM books ORDER BY book_id DESC", callback);
  },
  
  getById: (id, callback) => {
    db.query("SELECT * FROM books WHERE book_id = ?", [id], callback);
  },
  getByCategory: (category, callback) => {
    db.query("SELECT * FROM books WHERE category = ? ORDER BY book_id DESC", [category], callback);
  },

  create: (data, callback) => {
    db.query("INSERT INTO books SET ?", data, callback);
  },

  update: (id, data, callback) => {
    db.query("UPDATE books SET ? WHERE book_id = ?", [data, id], callback);
  },

  delete: (id, callback) => {
    db.query("DELETE FROM books WHERE book_id = ?", [id], callback);
  }
  
};

module.exports = Books;