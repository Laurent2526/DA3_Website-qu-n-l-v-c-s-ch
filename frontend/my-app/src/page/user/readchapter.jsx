import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import "../../layout/TONGHOP/readchapter.css"; 

const ReadChapter = () => {
  const { bookId, chapterId } = useParams();
  const navigate = useNavigate();
  const [currentChapter, setCurrentChapter] = useState(null);
  const [chaptersList, setChaptersList] = useState([]);
  const [bookTitle, setBookTitle] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // 1. Lấy tên sách để hiển thị ở thanh điều hướng nhỏ
    fetch(`http://localhost:5000/api/book/${bookId}`)
      .then((res) => res.json())
      .then((data) => {
        const b = Array.isArray(data) ? data[0] : data;
        if (b) setBookTitle(b.title);
      })
      .catch((err) => console.error(err));

    // 2. Lấy toàn bộ danh sách chương để tính toán nút Trước / Sau
    fetch(`http://localhost:5000/api/chapter/${bookId}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const sorted = [...data].sort((a, b) => a.chapter_number - b.chapter_number);
          setChaptersList(sorted);

          // Lọc ra dữ liệu của chương đang đọc hiện tại
          const activeCh = sorted.find((c) => c.chapter_id.toString() === chapterId.toString());
          setCurrentChapter(activeCh);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [bookId, chapterId]);

  if (loading) {
    return <div style={{ textAlign: "center", padding: "50px", fontSize: "18px" }}>Đang tải nội dung chương...</div>;
  }

  if (!currentChapter) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h3>Không tìm thấy nội dung chương truyện này!</h3>
        <Link to={`/sach/${bookId}`}>Quay lại chi tiết sách</Link>
      </div>
    );
  }

  // Xác định vị trí index để gán sự kiện cho nút Chương Trước / Chương Sau
  const currentIndex = chaptersList.findIndex((c) => c.chapter_id === currentChapter.chapter_id);
  const prevChapter = currentIndex > 0 ? chaptersList[currentIndex - 1] : null;
  const nextChapter = currentIndex < chaptersList.length - 1 ? chaptersList[currentIndex + 1] : null;

  return (
    /* LỚP BỌC NGOÀI CÙNG ĐỂ CHÈN ẢNH NỀN CHO RIÊNG TRANG NÀY */
    <div className="read-chapter-page-wrapper">
      
      <div className="read-chapter-container">
        
        {/* Thanh điều hướng nhỏ (Breadcrumb) */}
        <div className="read-breadcrumb">
          <Link to="/">Trang chủ</Link> /{" "}
          <Link to={`/sach/${bookId}`}>{bookTitle || "Chi tiết sách"}</Link> /{" "}
          <span>Chương {currentChapter.chapter_number}</span>
        </div>

        {/* Tên chương */}
        <h2 className="chapter-main-title">
          Chương {currentChapter.chapter_number}: {currentChapter.chapter_title}
        </h2>
        <p className="book-sub-title">Truyện: {bookTitle}</p>

        {/* Thanh ĐIỀU HƯỚNG TRÊN */}
        <div className="chapter-navigation-bar">
          <button 
            className="btn-nav-chapter"
            disabled={!prevChapter} 
            onClick={() => navigate(`/doc-truyen/${bookId}/${prevChapter.chapter_id}`)}
          >
            « Chương trước
          </button>

          <select 
            className="chapter-select-box"
            value={currentChapter.chapter_id} 
            onChange={(e) => navigate(`/doc-truyen/${bookId}/${e.target.value}`)}
          >
            {chaptersList.map((ch) => (
              <option key={ch.chapter_id} value={ch.chapter_id}>
                Chương {ch.chapter_number}: {ch.chapter_title}
              </option>
            ))}
          </select>

          <button 
            className="btn-nav-chapter"
            disabled={!nextChapter} 
            onClick={() => navigate(`/doc-truyen/${bookId}/${nextChapter.chapter_id}`)}
          >
            Chương sau »
          </button>
        </div>

        {/* KHU VỰC CHỮ NỘI DUNG CHƯƠNG TRUYỆN */}
        <div className="chapter-reading-content">
          {currentChapter.content || "Nội dung chương này đang để trống..."}
        </div>

        {/* Thanh ĐIỀU HƯỚNG DƯỚI */}
        <div className="chapter-navigation-bar nav-bottom">
          <button 
            className="btn-nav-chapter"
            disabled={!prevChapter} 
            onClick={() => navigate(`/doc-truyen/${bookId}/${prevChapter.chapter_id}`)}
          >
            « Chương trước
          </button>
          
          <button 
            className="btn-nav-chapter"
            disabled={!nextChapter} 
            onClick={() => navigate(`/doc-truyen/${bookId}/${nextChapter.chapter_id}`)}
          >
            Chương sau »
          </button>
        </div>

      </div>
    </div>
  );
};

export default ReadChapter;