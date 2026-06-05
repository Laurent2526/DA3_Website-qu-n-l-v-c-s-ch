const Books = require("../models/BooksModel");

// 1. Lấy toàn bộ sách (Dùng cho Trang Chủ)
exports.getAll = (req, res) => {
  console.log("Đang gọi hàm lấy danh sách sách từ Database...");
  Books.getAll((err, results) => {
    if (err) {
      console.error("Lỗi truy vấn:", err);
      return res.status(500).json(err);
    }
    return res.json(results);
  });
};

// 2. LỌC THEO THỂ LOẠI (Hàm mới thêm để chạy các trang Văn học, Thiếu nhi...)
exports.getByCategory = (req, res) => {
  const categoryName = req.params.category; 
  Books.getByCategory(categoryName, (err, results) => {
    if (err) return res.status(500).json(err);
    return res.json(results);
  });
};

// 3. Lấy chi tiết 1 cuốn sách (Dùng cho trang đọc sách)
exports.getById = (req, res) => {
  Books.getById(req.params.id, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// 4. THÊM MỚI (Giữ nguyên phần upload bìa của bạn)
exports.create = (req, res) => {
  const data = req.body;

  // Xử lý file ảnh bìa nếu có
  if (req.file) {
    data.cover_image = req.file.filename;
  }

  Books.create(data, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Thêm thành công" });
  });
};

// 5. CẬP NHẬT (Giữ nguyên phần cập nhật bìa và thông tin của bạn)
exports.update = (req, res) => {
  const { id } = req.params;
  
  const data = {
    title: req.body.title,
    author: req.body.author,
    category: req.body.category,
    description: req.body.description
  };

  // Nếu Admin chọn file ảnh mới, cập nhật lại cover_image
  if (req.file) {
    data.cover_image = req.file.filename;
  }

  console.log("Đang cập nhật sách ID:", id);

  Books.update(id, data, (err, result) => {
    if (err) {
      console.error("Lỗi SQL:", err.sqlMessage);
      return res.status(500).json({ error: err.sqlMessage });
    }
    res.json({ message: "Cập nhật thành công" });
  });
};

// 6. XÓA SÁCH
exports.delete = (req, res) => {
  Books.delete(req.params.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Xóa thành công" });
  });
};