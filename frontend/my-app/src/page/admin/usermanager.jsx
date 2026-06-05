import { useState, useEffect } from "react";
import axios from "axios";
import "../../layout/admin/usermanager.css"; 

function UserManager() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: ""
  });

  // 1. Tự động lấy danh sách tài khoản từ DB khi vừa vào trang Admin
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Lỗi lấy danh sách user từ MySQL:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. Thêm tài khoản trực tiếp từ Admin
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password || !form.email) {
      alert("Vui lòng điền đầy đủ Tên đăng nhập, Email và Mật khẩu!");
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/users", {
        username: form.username,
        email: form.email,
        password: form.password,
        provider: "local"
      });
      alert("Thêm tài khoản thành công!");
      fetchUsers(); 
      setForm({ username: "", email: "", password: "" });
    } catch (err) {
      console.error("Lỗi thêm tài khoản:", err);
      alert("Không thể thêm tài khoản, vui lòng kiểm tra lại!");
    }
  };

  // 3. Xóa tài khoản dựa vào user_id từ database
  const handleDelete = async (userId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa tài khoản này khỏi hệ thống không?")) {
      try {
        await axios.delete(`http://localhost:5000/api/users/${userId}`);
        alert("Xóa tài khoản thành công!");
        fetchUsers();
      } catch (err) {
        console.error("Lỗi xóa user:", err);
      }
    }
  };

  return (
    <div className="user-manager-container">
      <h2>Quản lý tài khoản</h2>

      {/* Form thêm tài khoản */}
      <form onSubmit={handleAdd} className="user-manager-form">
        <input 
          placeholder="Tên đăng nhập" 
          value={form.username}
          onChange={e => setForm({...form, username: e.target.value})}
          className="input-username"
          required
        />
        <input 
          placeholder="Email liên hệ" 
          type="email"
          value={form.email}
          onChange={e => setForm({...form, email: e.target.value})}
          className="input-email"
          required
        />
        <input 
          placeholder="Mật khẩu" 
          type="password"
          value={form.password}
          onChange={e => setForm({...form, password: e.target.value})}
          className="input-password"
          required
        />
        <button type="submit" className="btn-add">
          Thêm tài khoản
        </button>
      </form>

      {/* Bảng hiển thị danh sách tài khoản */}
      <table className="user-table">
        <thead>
          <tr>
            <th style={{ width: "80px" }}>ID</th>
            <th>Tên đăng nhập</th>
            <th>Email hệ thống</th>
            <th style={{ width: "150px" }}>Hình thức</th>
            <th style={{ width: "120px", textAlign: "center" }}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {users && users.length > 0 ? (
            users.map((u) => (
              <tr key={u.user_id}>
                <td style={{ fontWeight: "bold" }}>{u.user_id}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>
                  <span className="provider-badge">
                    {u.provider || "local"}
                  </span>
                </td>
                <td style={{ textAlign: "center" }}>
                  <button 
                    onClick={() => handleDelete(u.user_id)} 
                    className="btn-delete"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="no-data-cell">
                Đang tải dữ liệu tài khoản từ MySQL hoặc hệ thống chưa có tài khoản nào...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserManager;