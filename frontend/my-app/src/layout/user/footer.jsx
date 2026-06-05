// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../TONGHOP/home.css";   

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Main Footer Content - 3 cột */}
        <div className="footer-grid">
          {/* Cột 1: Thông tin */}
          <div className="footer-column">
            <h3>THÔNG TIN</h3>
            <ul>
              <li><Link to="/thoa-thuan">Thỏa thuận người dùng</Link></li>
              <li><Link to="/bao-mat">Chính sách bảo mật</Link></li>
              <li><Link to="/ban-quyen">Chính sách bản quyền</Link></li>
              <li><Link to="/hoan-tra">Chính sách hoàn trả</Link></li>
            </ul>
          </div>

          {/* Cột 2: Hỗ trợ khách hàng */}
          <div className="footer-column">
            <h3>HỖ TRỢ KHÁCH HÀNG</h3>
            <ul>
              <li><Link to="/faq">Hỏi đáp</Link></li>
              <li><Link to="/huong-dan">Hướng dẫn sử dụng</Link></li>
            </ul>
          </div>

          {/* Cột 3: Đối tác */}
          <div className="footer-column">
            <h3>ĐỐI TÁC & TÀI KHOẢN</h3>
            <ul>
              <li>
                <Link to="/dang-nhap">Đăng nhập tài khoản</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Thông tin công ty */}
        <div className="footer-company">
          <p><strong>Tên Doanh Nghiệp:</strong> Công ty TNHH Công Nghệ VOOC</p>
          <p>
            <strong>MST/DKKD/QĐTL:</strong> 0401774836 do Phòng Đăng Ký Kinh Doanh, 
            Sở Kế Hoạch - Đầu Tư TP. Đà Nẵng cấp ngày 01/07/2016
          </p>
          <p>
            <strong>Địa chỉ:</strong> Số 119 Ngai Nam, Phường Hòa Cường Bắc, 
            Quận Hải Châu, Thành phố Đà Nẵng, Việt Nam
          </p>
          <div className="footer-contact">
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:lienhe@umbalena.vn">lienhe@umbalena.vn</a>
            </p>
            <p>
              <strong>Điện thoại:</strong>{" "}
              <a href="tel:0935698229">0935 698 229</a>
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-copyright">
          © {new Date().getFullYear()} Thư viện số Umbalena. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;