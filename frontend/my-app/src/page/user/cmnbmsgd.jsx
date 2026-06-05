import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import "../../layout/TONGHOP/cmnbmsgd.css"; 

const Lesson1 = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // Hook hỗ trợ chuyển hướng sang trang đọc
  const [book, setBook] = useState(null);
  const [chapters, setChapters] = useState([]);

  useEffect(() => {
    if (id) {
      // Lấy thông tin sách
      fetch(`http://localhost:5000/api/book/${id}`)
        .then(res => res.json())
        .then(data => {
          setBook(Array.isArray(data) ? data[0] : data);
        })
        .catch(err => console.error("Lỗi lấy chi tiết sách:", err));

      // Lấy danh sách chương của sách này
      fetch(`http://localhost:5000/api/chapter/${id}`)
        .then(res => res.json())
        .then(data => {
          // Sắp xếp chương theo thứ tự tăng dần từ bé đến lớn
          const sorted = Array.isArray(data) ? [...data].sort((a, b) => a.chapter_number - b.chapter_number) : [];
          setChapters(sorted);
        })
        .catch(err => console.error("Lỗi lấy danh sách chương:", err));
    }
  }, [id]);

  // Hàm xử lý khi nhấn nút "Đọc ngay" -> Tự động chuyển hướng đến chương đầu tiên
  const handleReadNow = () => {
    if (chapters.length > 0) {
      navigate(`/doc-truyen/${id}/${chapters[0].chapter_id}`);
    } else {
      alert("Truyện hiện tại chưa cập nhật chương nào!");
    }
  };

  return (
    <div className="page-container">
      
      <div className="book-header-container">
        {/* Ảnh bìa đứng độc lập hoàn toàn ở ngoài */}
        <div className="lesson-cover">
          <img 
            src={book && book.cover_image ? `http://localhost:5000/uploads/${book.cover_image}` : "https://via.placeholder.com/300x400?text=No+Image"} 
            alt={book ? book.title : "Bìa sách"}
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/300x400?text=No+Image";
            }}
          />
        </div>

        {/* Thẻ trắng chứa riêng Thông tin và Nút bấm */}
        <div className="main-content-card">
          <div className="lesson-info">
            <h1>{book ? book.title : "Đang tải tên truyện..."}</h1>
            <div className="info-grid">
              <p><strong>Tác giả:</strong> {book ? book.author : "Chưa rõ"}</p>
              <p><strong>Thể loại:</strong> {book ? book.category : "Chưa rõ"}</p>
              <p><strong>Lượt xem:</strong> {book ? book.view_count : 0}</p>
              <p><strong>Ngày đăng:</strong> {book ? new Date(book.created_at).toLocaleDateString() : "Đang cập nhật"}</p>
            </div>

            <div className="lesson-buttons">
              <button className="btn-read" onClick={handleReadNow}>Đọc ngay</button>
              <button className="btn-save">Lưu</button>
            </div>
          </div>
        </div>
      </div>

      <div className="secondary-content">
        
        {/* Khối danh sách chương truyện */}
        <section className="chapters-section">
          <h2>DANH SÁCH CHƯƠNG</h2>
          <div className="chapter-list">
            {chapters.length > 0 ? (
              chapters.map(ch => (
                <div 
                  key={ch.chapter_id} 
                  className="chapter-item-link"
                  onClick={() => navigate(`/doc-truyen/${id}/${ch.chapter_id}`)}
                >
                  <strong>Chương {ch.chapter_number}:</strong>
                  <span className="chapter-title-text">{ch.chapter_title}</span>
                </div>
              ))
            ) : (
              <p className="no-chapter-text">Sách đang được cập nhật nội dung...</p>
            )}
          </div>
        </section>

        {/* Khối Tóm tắt */}
        <section className="summary-section">
          <h2>TÓM TẮT</h2>
          <p>{book ? book.description : "Đang cập nhật nội dung tóm tắt..."}</p>
        </section>

        {/* Khối Thảo luận */}
        <section className="comment-section">
          <h2>THẢO LUẬN</h2>
          <p>Để lại một bình luận:</p>
          <textarea placeholder="Viết bình luận của bạn..."></textarea>
          <button className="btn-submit">Gửi bình luận</button>
          <small>Email của bạn sẽ không được hiển thị công khai.</small>
        </section>

      </div>
    </div>
  );
};

export default Lesson1;