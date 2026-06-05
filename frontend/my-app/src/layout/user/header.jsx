import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../TONGHOP/home.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 1100) {
        setIsMenuOpen(false);
        setIsDropdownOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="menu_main">
      <div className="menu_container">
        {/* Logo */}
        <div className="logo-wrapper">
          <Link to="/">
            <img
              src="https://umbalena.vn/front_end/images/logo.svg"
              alt="Umbalena Logo"
              className="logo-img"
            />
          </Link>
        </div>

        {/* Hamburger */}
        <button 
          className="hamburger" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>

        {/* Menu chính */}
        <ul className={`menu ${isMenuOpen ? "active" : ""}`}>
          <li><Link to="/">Trang chủ</Link></li>
          
          <li
            className="sachvanhoc"
            onMouseEnter={() => windowWidth > 1100 && setIsDropdownOpen(true)}
            onMouseLeave={() => windowWidth > 1100 && setIsDropdownOpen(false)}
          >
            <Link 
              to="/van-hoc" 
              onClick={(e) => {
                if (windowWidth <= 1100) {
                  // Chỉ ngăn chuyển trang trên Mobile để mở dropdown
                  e.preventDefault();
                  setIsDropdownOpen(!isDropdownOpen);
                }
              }}
            >
              Sách văn học 
              {windowWidth <= 1100 && (isDropdownOpen ? " ▲" : " ▼")}
            </Link>
            
            <div className={`list-vanhoc ${isDropdownOpen ? "show" : ""}`}>
              <ul>
                {/* Trỏ về các Route đã khai báo ở App.jsx */}
                <li><Link to="/nuoc-ngoai" onClick={() => setIsDropdownOpen(false)}>Sách nước ngoài</Link></li>
                <li><Link to="/trong-nuoc" onClick={() => setIsDropdownOpen(false)}>Sách trong nước</Link></li>
              </ul>
            </div>
          </li>

          <li><Link to="/thieu-nhi">Sách thiếu nhi</Link></li>
          <li><Link to="/khoa-hoc">Khoa học</Link></li>
          <li><Link to="/self-help">Self-help</Link></li>
          <li><Link to="/dang-ky">Đăng ký</Link></li>
          <li><Link to="/dang-nhap">Đăng nhập</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;