import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../../layout/TONGHOP/category.css'; 

const CategoryPage = ({ category, title, quote, authorQuote, bannerImg, initialFilter }) => {
    const [books, setBooks] = useState([]);
    const [filterType, setFilterType] = useState(initialFilter || 'all'); 

    // Cập nhật lại tab lọc khi người dùng chuyển trang từ Navbar (ví dụ từ Văn học sang Sách nước ngoài)
    useEffect(() => {
        setFilterType(initialFilter || 'all');
    }, [initialFilter, category]);

    useEffect(() => {
        // Sử dụng encodeURIComponent để đảm bảo các chữ có dấu như "Văn học" được gửi đi đúng định dạng URL
        const categoryEncoded = encodeURIComponent(category);
        axios.get(`http://localhost:5000/api/book/category/${categoryEncoded}`)
            .then(res => {
                setBooks(res.data);
            })
            .catch(err => console.error("Lỗi lấy dữ liệu:", err));
    }, [category]); // Chỉ fetch lại khi category thay đổi

    // Tạo class dựa trên category để đổi nền CSS
    const normalizeForClass = (str) => {
        return str.toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/\s+/g, "-");
    };

    const pageClass = `category-container page-${normalizeForClass(category)}`;

    // Hàm xử lý khi thay đổi tab lọc
    const handleFilterChange = (type) => {
        setFilterType(type);
        // Ở đây, nếu backend có hỗ trợ lọc theo nguồn gốc, bạn sẽ gọi lại API
        // Ví dụ: axios.get(`http://localhost:5000/api/books/category/${category}?origin=${type}`)
        // Hiện tại, chúng ta chỉ thay đổi trạng thái và hiển thị thông báo nếu không phải 'all'
    };

    // Logic lọc sách ngay tại Frontend dựa trên tab được chọn
    const displayedBooks = books.filter(book => {
        if (filterType === 'all') return true;
        if (filterType === 'domestic') return book.origin === 'Trong nước';
        if (filterType === 'foreign') return book.origin === 'Nước ngoài';
        return true;
    });


    return (
        <div className={pageClass}>
            <div className="category-header-banner">
                <div className="banner-left">
                    <img src={bannerImg} alt="Banner" />
                </div>
                <div className="banner-right">
                    <h2 className="category-title">{title}</h2>
                    <p className="category-quote">"{quote}"</p>
                    <p className="category-author">{authorQuote}</p>
                </div>
            </div>

            <div className="category-content-section">
                <div className="filter-tabs">
                    <span
                        className={`tab ${filterType === 'all' ? 'active' : ''}`}
                        onClick={() => handleFilterChange('all')}>Tổng hợp</span>
                    <span
                        className={`tab ${filterType === 'domestic' ? 'active' : ''}`}
                        onClick={() => handleFilterChange('domestic')}>Sách trong nước</span>
                    <span
                        className={`tab ${filterType === 'foreign' ? 'active' : ''}`}
                        onClick={() => handleFilterChange('foreign')}>Sách nước ngoài</span>
                </div>

                <div className="books-grid">
                    {displayedBooks.length > 0 ? (
                        displayedBooks.map((book) => (
                            <Link to={`/sach/${book.book_id}`} key={book.book_id} className="book-item-card">
                                <div className="book-cover">
                                    <img src={book.cover_image ? `http://localhost:5000/uploads/${book.cover_image}` : "https://via.placeholder.com/150x200?text=No+Image"} alt={book.title} />
                                </div>
                                <p className="book-item-title">{book.title}</p>
                            </Link>
                        ))
                    ) : (
                        <p>Hiện chưa có sách nào thuộc thể loại này.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CategoryPage;