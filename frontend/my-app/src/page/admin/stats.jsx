import React, { useState, useEffect } from "react";
import axios from "axios";

function Stats() {
  const [totalViews, setTotalViews] = useState(0);
  const [loading, setLoading] = useState(true);

  // Gọi API lấy số liệu thống kê thực tế từ Backend
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Nhớ kiểm tra lại cổng port của backend (ví dụ 5000)
        const res = await axios.get("http://localhost:5000/api/view/stats");
        setTotalViews(res.data.total_views);
      } catch (err) {
        console.error("Lỗi khi kết nối API lấy dữ liệu thống kê:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "'Segoe UI', Roboto, sans-serif" }}>
      <h2 style={{ color: "#333", marginBottom: "20px" }}>Thống kê hệ thống</h2>
      
      {loading ? (
        <p style={{ color: "#888" }}>Đang tải dữ liệu số liệu từ MySQL...</p>
      ) : (
        <div style={{
          display: "inline-block",
          minWidth: "250px",
          padding: "20px",
          background: "linear-gradient(135deg, #0f3c57 0%, #1d5b80 100%)",
          color: "white",
          borderRadius: "8px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
        }}>
          <h4 style={{ margin: "0 0 10px 0", textTransform: "uppercase", letterSpacing: "1px", opacity: 0.9, fontSize: "14px" }}>
            Tổng lượt đọc sách
          </h4>
          <p style={{ margin: 0, fontSize: "36px", fontWeight: "bold" }}>
            {totalViews.toLocaleString()} <span style={{ fontSize: "16px", fontWeight: "normal" }}>lượt</span>
          </p>
        </div>
      )}
    </div>
  );
}

export default Stats;