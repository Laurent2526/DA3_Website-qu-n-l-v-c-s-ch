const Chapters = require("../models/ChaptersModel");

exports.getAll = (req, res) => {
  Chapters.getAll((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.create = (req, res) => {
  Chapters.create(req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Thêm thành công" });
  });
};
exports.getByBook = (req, res) => {
  Chapters.getByBook(req.params.bookId, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};
exports.update = (req, res) => {
  Chapters.update(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Cập nhật chương thành công" });
  });
};

exports.delete = (req, res) => {
  Chapters.delete(req.params.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Xóa chương thành công" });
  });
};