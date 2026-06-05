const express = require("express");
const router = express.Router();
const booksController = require("../controllers/books.controller");

const multer = require("multer");
const path = require("path");

// ⚙️ cấu hình lưu ảnh
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// API
router.get("/", booksController.getAll);
router.get("/category/:category", booksController.getByCategory);
router.get("/:id", booksController.getById);

// thêm upload ảnh
router.post("/", upload.single("cover"), booksController.create);

router.put("/:id", upload.single("cover"), booksController.update);
router.delete("/:id", booksController.delete);

module.exports = router;