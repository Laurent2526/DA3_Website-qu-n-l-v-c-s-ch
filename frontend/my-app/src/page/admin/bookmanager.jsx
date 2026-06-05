import { useEffect, useState } from "react";

function BookManager() {
  const [books, setBooks] = useState([]);
  const [editingId, setEditingId] = useState(null); // Lưu ID khi đang sửa
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    cover_image: null, // Đây là file mới người dùng chọn
    current_cover: "", // Lưu tên file ảnh cũ để hiển thị preview
    description: ""
  });

  // 1. Load danh sách sách từ backend
  const fetchBooks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/book");
      const data = await res.json();
      setBooks(data);
    } catch (error) {
      console.error("Lỗi khi load sách:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // 2. Hàm thêm sách mới
  const handleAdd = async () => {
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("author", form.author);
    formData.append("category", form.category);
    formData.append("description", form.description);
    formData.append("cover", form.cover_image);

    const res = await fetch("http://localhost:5000/api/book", {
      method: "POST",
      body: formData
    });

    if (res.ok) {
      alert("Thêm sách thành công!");
    } else {
      alert("Lỗi khi thêm sách!");
    }

    resetForm();
    fetchBooks();
  };

  const handleEditClick = (book) => {
    setEditingId(book.book_id);
    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description || "",
      current_cover: book.cover_image,
      cover_image: null 
    });
    window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const handleUpdate = async () => {
  if (!editingId) return;

  const formData = new FormData();
  formData.append("title", form.title);
  formData.append("author", form.author);
  formData.append("category", form.category);
  formData.append("description", form.description);
  
  // Chỉ gửi ảnh nếu người dùng chọn file mới
  if (form.cover_image) {
    formData.append("cover", form.cover_image); 
  }

  try {
    const res = await fetch(`http://localhost:5000/api/book/${editingId}`, {
      method: "PUT",
      body: formData // Không set Content-Type header khi dùng FormData
    });

    const result = await res.json();

    if (res.ok) {
      alert("Cập nhật sách thành công!");
      resetForm();
      fetchBooks();
    } else {
      alert("Lỗi: " + (result.error || result.message));
    }
  } catch (error) {
    console.error("Lỗi kết nối:", error);
    alert("Không thể kết nối đến server");
  }

    
  };

  // 5. Hàm xóa sách
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sách này?")) {
      await fetch(`http://localhost:5000/api/book/${id}`, {
        method: "DELETE"
      });
      fetchBooks();
    }
  };

  // Helper: Reset form về trạng thái trống
  const resetForm = () => {
    setEditingId(null);
    setForm({ 
      title: "", 
      author: "", 
      category: "", 
      cover_image: null, 
      current_cover: "", 
      description: "" 
    });
  };

  return (
    <div className="admin-container">
      <h2>{editingId ? "Cập nhật thông tin sách" : "Thêm sách mới"}</h2>

      {/* FORM NHẬP LIỆU */}
      <div className="add-book-form">
        <input
          placeholder="Tên sách"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Tác giả"
          value={form.author}
          onChange={e => setForm({ ...form, author: e.target.value })}
        />

        <input
          placeholder="Thể loại"
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
        />

        <div style={{ marginBottom: "10px" }}>
          <label style={{ fontSize: "12px", display: "block" }}>
            Ảnh bìa {editingId ? "(Để trống nếu giữ nguyên)" : "(Bắt buộc)"}:
          </label>
          {editingId && form.current_cover && !form.cover_image && (
            <img 
              src={`http://localhost:5000/uploads/${form.current_cover}`} 
              alt="Current" 
              style={{ width: "50px", height: "70px", marginBottom: "5px", borderRadius: "4px" }} 
            />
          )}
          <input
            type="file"
            onChange={(e) => setForm({ ...form, cover_image: e.target.files[0] })}
          />
        </div>

        <textarea
          placeholder="Mô tả"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />

        <div className="form-actions">
          {editingId ? (
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="btn-update" onClick={handleUpdate} style={{ backgroundColor: "#27ae60", color: "white" }}>
                Lưu thay đổi
              </button>
              <button className="btn-cancel" onClick={resetForm} style={{ backgroundColor: "#95a5a6", color: "white" }}>
                Hủy
              </button>
            </div>
          ) : (
            <button className="btn-add" onClick={handleAdd}>
              Thêm sách
            </button>
          )}
        </div>
      </div>

      <hr style={{ margin: "30px 0" }} />

      {/* BẢNG DANH SÁCH */}
      <table className="book-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Ảnh bìa</th>
            <th>Tên sách</th>
            <th>Tác giả</th>
            <th>Thể loại</th>
            <th>Thao tác</th>
          </tr>
        </thead>

        <tbody>
          {books.map((b) => (
            <tr key={b.book_id}>
              <td>{b.book_id}</td>
              <td>
                <img
                  src={`http://localhost:5000/uploads/${b.cover_image}`}
                  alt={b.title}
                  style={{ width: "60px", height: "80px", objectFit: "cover" }}
                />
              </td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.category}</td>
              <td>
                <button 
                  className="btn-edit" 
                  onClick={() => handleEditClick(b)}
                  style={{ backgroundColor: "#3498db", color: "white", marginRight: "5px", padding: "5px 10px", border: "none", cursor: "pointer" }}
                >
                  Sửa
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(b.book_id)}
                  style={{ backgroundColor: "#e74c3c", color: "white", padding: "5px 10px", border: "none", cursor: "pointer" }}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookManager;