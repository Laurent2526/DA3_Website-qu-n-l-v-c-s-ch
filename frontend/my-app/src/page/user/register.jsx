import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Dùng để chuyển hướng trang
import axios from 'axios'; // Dùng để gửi dữ liệu lên Backend
import "../../layout/TONGHOP/register.css"; 

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '', // Lưu tạm ở client (hoặc bỏ qua vì DB hiện tại không lưu cột này)
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Kiểm tra mật khẩu khớp nhau trước khi gửi đi
    if (formData.password !== formData.confirmPassword) {
      alert("Mật khẩu nhập lại không khớp!");
      return;
    }

    try {
      // Ánh xạ (mapping) dữ liệu khớp chính xác với tên các cột trong bảng `users` của MySQL
      const dataToSend = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        provider: 'local' // Đăng ký trực tiếp trên web mặc định là local
      };

      // Gửi request POST tới router backend (hãy đổi lại port nếu backend của bạn chạy port khác 5000)
      const response = await axios.post("http://localhost:5000/api/users", dataToSend);
      
      if (response.status === 200 || response.status === 201) {
        alert("Đăng ký tài khoản thành công!");
        navigate("/dang-nhap"); // Chuyển hướng người dùng sang trang Đăng nhập
      }
    } catch (error) {
      console.error("Lỗi đăng ký:", error);
      // Hiển thị thông báo lỗi từ backend trả về nếu có (ví dụ: trùng email, trùng username...)
      alert(error.response?.data?.message || "Đăng ký thất bại, vui lòng thử lại!");
    }
  };
  
  return (
    <main className="register-wrapper">
      <div className="register-container">
        {/* Avatar/Logo */}
        <img 
          src="https://i.pinimg.com/736x/cf/f5/a1/cff5a10dfa9251a04bb123c826ef0632.jpg" 
          alt="Avatar" 
          className="register-avatar" 
        />
        
        <h2>Đăng ký tài khoản</h2>

        <form className="register-form" onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="fullName"
            placeholder="Họ và tên" 
            required 
            onChange={handleChange}
          />
          <input 
            type="email" 
            name="email"
            placeholder="Email liên hệ" 
            required 
            onChange={handleChange}
          />
          <input 
            type="text" 
            name="username"
            placeholder="Tên đăng nhập" 
            required 
            onChange={handleChange}
          />
          <input 
            type="password" 
            name="password"
            placeholder="Mật khẩu" 
            required 
            onChange={handleChange}
          />
          <input 
            type="password" 
            name="confirmPassword"
            placeholder="Xác nhận mật khẩu" 
            required 
            onChange={handleChange}
          />
          
          <button type="submit">Tạo tài khoản</button>
        </form>

        <Link to="/dang-nhap" className="login-link">
          Đã có tài khoản? <strong>Đăng nhập ngay</strong>
        </Link>
      </div>
    </main>
  );
};

export default Register;