import { useState } from "react";
import BookManager from "./bookmanager";
import ChapterManager from "./ChapterManager";
import UserManager from "./UserManager";
import Stats from "./Stats";
import "../../layout/admin/adminpage.css";

function AdminPage() {
  const [tab, setTab] = useState("books");

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Admin</h2>
        <p onClick={() => setTab("books")}>📚 Quản lý sách</p>
        <p onClick={() => setTab("chapters")}>📖 Nội dung</p>
        <p onClick={() => setTab("users")}>👤 Tài khoản</p>
        <p onClick={() => setTab("stats")}>📊 Thống kê</p>
      </div>

      {/* Nội dung */}
      <div className="content">
        {tab === "books" && <BookManager />}
        {tab === "chapters" && <ChapterManager />}
        {tab === "users" && <UserManager />}
        {tab === "stats" && <Stats />}
      </div>
    </div>
  );
}

export default AdminPage;