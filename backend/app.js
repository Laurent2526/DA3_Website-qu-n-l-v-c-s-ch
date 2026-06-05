const path = require("path");
const fs = require('fs'); 
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

// BƯỚC 1: Khởi tạo app trước khi dùng bất cứ thứ gì liên quan đến nó
const app = express();

// BƯỚC 2: Cấu hình Middlewares 
app.use(cors()); 
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

// BƯỚC 3: Cấu hình static folder cho ảnh
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// BƯỚC 4: Tích hợp các Router
app.use("/api/book", require("./route/books.route"));
app.use("/api/chapter", require("./route/chapters.route"));
app.use("/api/users", require("./route/users.route"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    
    // Tự động tạo thư mục uploads nếu chưa có
    if (!fs.existsSync('./uploads')){
        fs.mkdirSync('./uploads');
        console.log("Đã tự động tạo thư mục /uploads");
    }
});