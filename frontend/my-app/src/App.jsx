import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./layout/user/header";
import Footer from "./layout/user/footer";
import TrangChu from "./page/user/home"; 
import Lesson1 from "./page/user/cmnbmsgd"; 
import AdminPage from "./page/admin/adminpage";
import CategoryPage from "./page/user/sachkh";
import ReadChapter from "./page/user/readchapter"; 
import Login from "./page/user/Signin";
import Register from "./page/user/register";

function App() {
  return (
    <Router>
      <Routes>
        {/* Nhóm các trang dành cho người dùng có chung Navbar và Footer */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<TrangChu />} />
                
                <Route path="/sach/:id" element={<Lesson1 />} />

                <Route path="/doc-truyen/:bookId/:chapterId" element={<ReadChapter />} />
                
                <Route path="/dang-nhap" element={<Login />} />
                <Route path="/dang-ky" element={<Register />} />

                <Route path="/van-hoc" element={
                    <CategoryPage 
                        category="Văn học" 
                        title="Sách Văn Học" 
                        quote="Sách của một kẻ hành khất còn giá trị hơn dòng máu của kẻ quý tộc." 
                        authorQuote="Shakespeare"
                        bannerImg="/assets/img/vanhoc-banner.jpg" 
                    />
                } />
                <Route path="/nuoc-ngoai" element={
                    <CategoryPage category="Văn học" title="Sách Văn Học Nước Ngoài" bannerImg="/assets/img/vanhoc-banner.jpg" initialFilter="foreign" />
                } />
                <Route path="/trong-nuoc" element={
                    <CategoryPage category="Văn học" title="Sách Văn Học Trong Nước" bannerImg="/assets/img/vanhoc-banner.jpg" initialFilter="domestic" />
                } />
                
                <Route path="/thieu-nhi" element={
                    <CategoryPage 
                        category="Thiếu nhi" 
                        title="Sách Thiếu Nhi" 
                        quote="Hành trình trưởng thành luôn đầy bất ngờ, vì vậy hãy tận hưởng từng bước đi" 
                        authorQuote="Umbalena"
                        bannerImg="/assets/img/thieunhi-banner.jpg"
                    />
                } />

                <Route path="/khoa-hoc" element={
                    <CategoryPage 
                        category="Khoa học" 
                        title="Sách Khoa Học - Viễn Tưởng" 
                        quote="Science fiction is the mythology of the modern world." 
                        authorQuote="Gene Roddenberry"
                        bannerImg="/assets/img/khoahoc-banner.jpg"
                    />
                } />

                <Route path="/self-help" element={
                    <CategoryPage 
                        category="Self-help" 
                        title="Sách Self Help" 
                        quote="Believe you can and you're halfway there." 
                        authorQuote="Theodore Roosevelt"
                        bannerImg="/assets/img/selfhelp-banner.jpg"
                    />
                } />
              </Routes>
              <Footer />
            </>
          }
        />

        {/* Trang admin */}
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}

export default App;