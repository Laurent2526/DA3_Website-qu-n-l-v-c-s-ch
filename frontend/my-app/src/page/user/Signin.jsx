import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "../../layout/TONGHOP/Signin.css";

const Login = () => {
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Dữ liệu đăng nhập:", loginData);
    // Xử lý gọi API đăng nhập tại đây
  };

  // Tự động cuộn lên đầu trang khi component được mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="login-wrapper">
      <div className="login-container">
        {/* Avatar/Logo */}
        <img
          src="https://i.pinimg.com/736x/cf/f5/a1/cff5a10dfa9251a04bb123c826ef0632.jpg"
          alt="Avatar"
          className="login-avatar"
        />
        
        <h2>Đăng Nhập</h2>
        
        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Tên đăng nhập"
            aria-label="Tên đăng nhập"
            required
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            aria-label="Mật khẩu"
            required
            onChange={handleChange}
          />
          
          <button type="submit" className="btn-login">Đăng Nhập</button>
        </form>

        <div className="login-footer">
          <Link to="/forgot-password" title="Khôi phục mật khẩu">Quên mật khẩu?</Link>
          <span className="divider">|</span>
          <Link to="/dang-ky" title="Đăng ký tài khoản mới">
            <strong>Tạo tài khoản mới</strong>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Login;