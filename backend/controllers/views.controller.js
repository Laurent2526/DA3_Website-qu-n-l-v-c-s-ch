const Views = require("../models/ViewsModel");

exports.getAll = (req, res) => {
  Views.getAll((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.create = (req, res) => {
  Views.create(req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Thêm thành công" });
  });
};
exports.getStats = (req, res) => {
  Views.getStats((err, stats) => {
    if (err) return res.status(500).json(err);
    res.json(stats); // Trả về dạng JSON { total_views: X }
  });
};