const Users = require("../models/UsersModel");

exports.getAll = (req, res) => {
  Users.getAll((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.create = (req, res) => {
  Users.create(req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Thêm thành công" });
  });
};
exports.update = (req, res) => {
  Users.update(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Cập nhật user thành công" });
  });
};

exports.delete = (req, res) => {
  Users.delete(req.params.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Xóa user thành công" });
  });
};