import React from "react";
import { Routes, Route } from "react-router-dom";
import TrangChu from "../../page/user/home";
import Register from "../../page/user/register";
import Login from "../../page/user/Signin";
import Lesson1 from "../../page/user/cmnbmsgd";


function Body() {
  return (
    <main className="flex-grow">
      <Routes>
        <Route path="/" element={<TrangChu />} />
        <Route path="/dang-ky" element={<Register />} />
        <Route path="/dang-nhap" element={<Login />} />
        <Route path="/cmnbmsgd" element={<Lesson1 />} />
        {/* Route động để khi click vào sách từ DB sẽ hiện nội dung */}
        <Route path="/sach/:id" element={<Lesson1 />} />
      </Routes>
    </main>
  );
}

export default Body;