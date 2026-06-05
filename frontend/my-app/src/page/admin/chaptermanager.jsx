import { useState, useEffect } from "react";
import "../../layout/admin/chaptermanager.css";

function ChapterManager() {
  // --- States quản lý danh sách sách & tìm kiếm ---
  const [allBooks, setAllBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredBooks, setFilteredBooks] = useState([]);

  // --- States quản lý sách đang chọn & chương ---
  const [selectedBook, setSelectedBook] = useState(null); // Ban đầu là null -> VÙNG 2 SẼ ẨN
  const [chapters, setChapters] = useState([]);
  const [editingChapter, setEditingChapter] = useState(null);

  // --- States Thêm Chương Mới ---
  const [newChapterNumber, setNewChapterNumber] = useState("");
  const [newChapterTitle, setNewChapterTitle] = useState("");
  const [newChapterContent, setNewChapterContent] = useState("");

  // --- State Sửa thông tin Sách ---
  const [editBookInfo, setEditBookInfo] = useState({ title: "", author: "", category: "", description: "" });

  const API_BASE_URL = "http://localhost:5000/api";

  useEffect(() => {
    fetchAllBooks();
  }, []);

  const fetchAllBooks = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/book`);
      const data = await res.json();
      const booksArray = Array.isArray(data) ? data : [];
      setAllBooks(booksArray);
      setFilteredBooks(booksArray);
    } catch (error) {
      console.error("Lỗi lấy danh sách sách:", error);
    }
  };

  const handleSearch = () => {
    // Khi tìm kiếm sách mới, ẩn Vùng 2 đi để người dùng chọn lại
    setSelectedBook(null); 
    
    if (!searchQuery.trim()) {
      setFilteredBooks(allBooks);
      return;
    }
    const query = searchQuery.toLowerCase().trim();
    const results = allBooks.filter(
      (b) => b.book_id.toString() === query || b.title.toLowerCase().includes(query)
    );
    setFilteredBooks(results);
  };

  const handleResetSearch = () => {
    setSearchQuery("");
    setFilteredBooks(allBooks);
    setSelectedBook(null); // Ẩn hoàn toàn vùng 2 khi bấm Reset
  };

  const handleSelectBook = async (book) => {
    setSelectedBook(book); // KÍCH HOẠT HIỂN THỊ VÙNG 2
    setEditBookInfo({
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description || "",
    });
    fetchChapters(book.book_id);
  };

  const fetchChapters = async (bookId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/chapter/${bookId}`);
      let data = await res.json();
      if (!Array.isArray(data)) data = [];
      
      const sortedChapters = [...data].sort((a, b) => a.chapter_number - b.chapter_number);
      setChapters(sortedChapters);
    } catch (error) {
      console.error("Lỗi lấy danh sách chương:", error);
    }
  };

  const handleUpdateBook = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/book/${selectedBook.book_id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editBookInfo),
      });
      if (res.ok) {
        alert("Cập nhật thông tin sách thành công!");
        fetchAllBooks();
        setSelectedBook({ ...selectedBook, ...editBookInfo });
      }
    } catch (error) {
      alert("Lỗi cập nhật sách");
    }
  };

  const handleAddChapter = async (e) => {
    e.preventDefault();
    if (!newChapterNumber || !newChapterTitle) return alert("Vui lòng nhập số chương và tên chương!");

    try {
      const res = await fetch(`${API_BASE_URL}/chapter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          book_id: selectedBook.book_id,
          chapter_number: parseInt(newChapterNumber),
          chapter_title: newChapterTitle,
          content: newChapterContent,
        }),
      });

      if (res.ok) {
        alert("Thêm chương thành công!");
        setNewChapterNumber("");
        setNewChapterTitle("");
        setNewChapterContent("");
        fetchChapters(selectedBook.book_id);
      }
    } catch (error) {
      alert("Lỗi khi thêm chương");
    }
  };

  const handleSaveUpdateChapter = async (chapterId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/chapter/${chapterId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapter_number: parseInt(editingChapter.chapter_number),
          chapter_title: editingChapter.chapter_title,
          content: editingChapter.content,
        }),
      });

      if (res.ok) {
        alert("Cập nhật chương thành công!");
        setEditingChapter(null);
        fetchChapters(selectedBook.book_id);
      }
    } catch (error) {
      alert("Lỗi khi cập nhật chương");
    }
  };

  const handleDeleteChapter = async (chapterId) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa chương này?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/chapter/${chapterId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        alert("Xóa chương thành công!");
        fetchChapters(selectedBook.book_id);
      }
    } catch (error) {
      alert("Lỗi khi xóa chương");
    }
  };

  return (
    <div className="manager-container">
      {/* ==================== VÙNG 1: TÌM KIẾM & CHỌN SÁCH ==================== */}
      <div className="search-box-wrapper">
        <h3>Quản lý nội dung sách</h3>
        <div className="search-controls">
          <input
            className="search-input"
            placeholder="Nhập ID hoặc tên sách cần tìm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleSearch}>Tìm kiếm</button>
          <button className="btn btn-secondary" onClick={handleResetSearch}>Reset</button>
        </div>

        <table className="books-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên sách</th>
              <th>Tác giả</th>
              <th>Thể loại</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map((book) => (
              <tr key={book.book_id}>
                <td>{book.book_id}</td>
                <td style={{ fontWeight: "bold" }}>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.category}</td>
                <td>
                  {/* Hành động Click vào đây sẽ gán selectedBook và kích hoạt hiển thị Vùng 2 */}
                  <button className="btn btn-success" onClick={() => handleSelectBook(book)}>
                    Quản lý chương »
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ==================== VÙNG 2: CHI TIẾT SÁCH & QUẢN LÝ CHƯƠNG ==================== */}
      {/* Chỉ khi selectedBook khác null (tức là đã bấm nút Quản lý chương) thì khối div dưới này mới render ra màn hình */}
      {selectedBook && (
        <div className="detail-grid">
          
          {/* CỘT TRÁI: Form Sửa Sách & Thêm Chương */}
          <div className="form-panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h4 className="panel-title-orange">⚙️ Sửa thông tin Sách (ID: {selectedBook.book_id})</h4>
              {/* Thêm nút đóng nhanh vùng quản lý nếu muốn ẩn đi */}
              <button className="btn btn-secondary" style={{ padding: "2px 8px", fontSize: "12px" }} onClick={() => setSelectedBook(null)}>Đóng ✕</button>
            </div>
            
            <form onSubmit={handleUpdateBook} className="meta-form">
              <label>Tên truyện:
                <input value={editBookInfo.title} onChange={(e) => setEditBookInfo({ ...editBookInfo, title: e.target.value })} required />
              </label>
              <label>Tác giả:
                <input value={editBookInfo.author} onChange={(e) => setEditBookInfo({ ...editBookInfo, author: e.target.value })} />
              </label>
              <label>Thể loại:
                <input value={editBookInfo.category} onChange={(e) => setEditBookInfo({ ...editBookInfo, category: e.target.value })} />
              </label>
              <label>Giới thiệu tóm tắt:
                <textarea rows={4} value={editBookInfo.description} onChange={(e) => setEditBookInfo({ ...editBookInfo, description: e.target.value })} />
              </label>
              <button type="submit" className="btn" style={{ background: "#ff8c00", color: "#fff" }}>
                Cập nhật thông tin sách
              </button>
            </form>

            <hr style={{ margin: "25px 0", border: "0", borderTop: "1px dashed #ccc" }} />

            <h4 className="panel-title-blue">➕ Thêm chương mới</h4>
            <form onSubmit={handleAddChapter} className="meta-form">
              <div className="form-row-inline">
                <input style={{ width: "30%" }} type="number" placeholder="Số chương" value={newChapterNumber} onChange={(e) => setNewChapterNumber(e.target.value)} />
                <input style={{ width: "70%" }} placeholder="Tên chương (VD: Chương 3: Khám phá)" value={newChapterTitle} onChange={(e) => setNewChapterTitle(e.target.value)} />
              </div>
              <textarea rows={5} placeholder="Nội dung chữ của chương truyện..." value={newChapterContent} onChange={(e) => setNewChapterContent(e.target.value)} />
              <button type="submit" className="btn btn-primary" style={{ background: "#17a2b8" }}>
                Thêm Chương Mới
              </button>
            </form>
          </div>

          {/* CỘT PHẢI: Danh sách chương đi kèm */}
          <div className="list-panel">
            <h4 className="panel-title-dark">📚 Danh sách chương ({chapters.length} chương)</h4>
            
            <div className="chapters-scroll-box">
              {chapters.length === 0 ? (
                <p style={{ color: "#999", style: "italic" }}>Truyện này chưa có chương nào.</p>
              ) : (
                <div>
                  {chapters.map((c) => (
                    <div key={c.chapter_id} className="chapter-item-card">
                      {editingChapter?.chapter_id === c.chapter_id ? (
                        <div className="chapter-edit-mode">
                          <div className="form-row-inline">
                            <input style={{ width: "25%" }} type="number" value={editingChapter.chapter_number} onChange={(e) => setEditingChapter({ ...editingChapter, chapter_number: e.target.value })} />
                            <input style={{ width: "75%" }} value={editingChapter.chapter_title} onChange={(e) => setEditingChapter({ ...editingChapter, chapter_title: e.target.value })} />
                          </div>
                          <textarea rows={3} value={editingChapter.content || ""} onChange={(e) => setEditingChapter({ ...editingChapter, content: e.target.value })} />
                          <div className="action-group" style={{ justifyContent: "flex-end" }}>
                            <button className="btn btn-success" style={{ padding: "4px 12px" }} onClick={() => handleSaveUpdateChapter(c.chapter_id)}>Lưu</button>
                            <button className="btn btn-secondary" style={{ padding: "4px 12px" }} onClick={() => setEditingChapter(null)}>Hủy</button>
                          </div>
                        </div>
                      ) : (
                        <div className="chapter-view-mode">
                          <div>
                            <strong>Chương {c.chapter_number}:</strong> {c.chapter_title}
                          </div>
                          <div className="action-group">
                            <button className="btn btn-warning" style={{ padding: "3px 10px" }} onClick={() => setEditingChapter(c)}>Sửa</button>
                            <button className="btn btn-danger" style={{ padding: "3px 10px" }} onClick={() => handleDeleteChapter(c.chapter_id)}>Xóa</button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default ChapterManager;