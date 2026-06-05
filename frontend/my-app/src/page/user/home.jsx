import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "../../layout/TONGHOP/home.css";

const TrangChu = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/book')
      .then(res => res.json())
      .then(data => {
        setBooks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi khi lấy dữ liệu:", err);
        setLoading(false);
      });
  }, []);

  // HÀM HELPER: Lọc sách theo thể loại để tái sử dụng
  const renderBookSection = (title, categoryName, sectionClass) => {
    // Chuyển đổi tên thể loại sang slug khớp với Route trong App.jsx
    const getCategorySlug = (name) => {
      const map = {
        "Văn học": "van-hoc",
        "Thiếu nhi": "thieu-nhi",
        "Khoa học": "khoa-hoc",
        "Self-help": "self-help"
      };
      return map[name] || name.toLowerCase();
    };

    // Lọc danh sách sách theo category (không phân biệt hoa thường)
    const filteredBooks = books.filter(book => 
      book.category?.toLowerCase() === categoryName.toLowerCase()
    );

    if (filteredBooks.length === 0 && categoryName !== "all") return null;

    return (
      <div className={sectionClass}>
        <h2>{title}</h2>
        <div className="book-list">
          {filteredBooks.map((book) => (
            <Link key={book.book_id} to={`/sach/${book.book_id}`} className="book-link">
              <div className="book-item">
                <div className="bia">
                  <img 
                    src={book.cover_image ? `http://localhost:5000/uploads/${book.cover_image}` : "https://via.placeholder.com/150x200?text=No+Image"} 
                    alt={book.title} 
                    onError={(e) => { e.target.src = "https://via.placeholder.com/150x200?text=No+Image"; }}
                  />
                </div>
                <p className="book-title">{book.title}</p>
                <span className="book-detail">{book.author || "Nhiều tác giả"}</span>
              </div>
            </Link>
          ))}
        </div>
        <Link to={`/${getCategorySlug(categoryName)}`} className="btn-learn-more">
           <button className="learn-more">Xem thêm</button>
        </Link>
      </div>
    );
  };

  return (
    <div className="home-container">
      {/* Banner */}
      <div className="trangchu" id="trangchu1">
        <h1>THƯ VIỆN SỐ HỌC TẬP HÀNG ĐẦU<br /><span className="highlight">VIỆT NAM</span></h1>
        <p className="subtext">No.1 Digital Library for People</p>
        <div className="features">
          <div className="feature-box"><p>Đa dạng các đầu sách hấp dẫn</p></div>
          <div className="feature-box"><p>Cập nhật liên tục</p></div>
          <div className="feature-box"><p>Tủ sách kỹ năng sống & phát triển bản thân</p></div>
        </div>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', padding: '50px' }}>Đang tải thư viện sách...</p>
      ) : (
        <>
          {/* 1. Tổng hợp sách (Tất cả sách) */}
          <div className="book-section" id="tonghop">
            <h2>TỔNG HỢP SÁCH TRUYỆN HAY</h2>
            <div className="book-list">
              {books.slice(0, 10).map((book) => (
                <Link key={book.book_id} to={`/sach/${book.book_id}`} className="book-link">
                   <div className="book-item">
                      <div className="bia">
                        <img src={book.cover_image ? `http://localhost:5000/uploads/${book.cover_image}` : "https://via.placeholder.com/150x200?text=No+Image"} alt={book.title} />
                      </div>
                      <p className="book-title">{book.title}</p>
                   </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 2. Các mục tự động lọc từ Database */}
          {renderBookSection("SÁCH VĂN HỌC", "Văn học", "book1")}
          {renderBookSection("SÁCH THIẾU NHI", "Thiếu nhi", "book2")}
          {renderBookSection("SÁCH KHOA HỌC", "Khoa học", "book1")}
          {renderBookSection("SÁCH SELF-HELP", "Self-help", "book2")}
        </>
      )}
    </div>
  );
};

export default TrangChu;