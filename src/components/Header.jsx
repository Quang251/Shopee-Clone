import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Header.css'

/**
 * Component Header - Hàng 1
 * Bao gồm: Logo, thanh tìm kiếm danh mục sản phẩm, và icon giỏ hàng
 */
function Header() {
  const navigate = useNavigate()
  // useState: Hook của React để quản lý state (trạng thái) của component
  // searchTerm: giá trị hiện tại của ô tìm kiếm
  const [searchTerm, setSearchTerm] = useState('')

  // Hàm xử lý khi người dùng nhập vào ô tìm kiếm
  // event.target.value: lấy giá trị mà người dùng vừa nhập
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
  }

  // Hàm xử lý khi người dùng nhấn Enter hoặc click nút tìm kiếm
  // encodeURIComponent: Mã hóa từ khóa để đảm bảo URL hợp lệ (ví dụ: khoảng trắng → %20)
  const handleSearch = () => {
    if (searchTerm.trim()) {
      // Navigate đến trang kết quả tìm kiếm với query parameter
      // Ví dụ: /search?q=điện+thoại
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`)
    }
  }

  // Hàm xử lý khi click vào icon giỏ hàng
  // navigate: hàm từ react-router-dom để chuyển trang
  // Chuyển đến trang quản lý sản phẩm thay vì trang giỏ hàng
  const handleCartClick = () => {
    navigate('/manage-products')
  }

  // Hàm xử lý khi click vào logo để về trang chủ
  const handleLogoClick = () => {
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo - khi click sẽ về trang chủ */}
        <div className="logo" onClick={handleLogoClick}>
          <h1>🛒 Shopee Clone</h1>
        </div>

        {/* Thanh tìm kiếm */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm, danh mục..."
            value={searchTerm}
            onChange={handleSearchChange}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="search-input"
          />
          <button onClick={handleSearch} className="search-button">
            🔍
          </button>
        </div>

        {/* Container cho các nút bên phải */}
        <div className="header-actions">
          {/* Icon giỏ hàng - khi click sẽ chuyển sang trang quản lý sản phẩm */}
          <div className="cart-icon" onClick={handleCartClick}>
            <span className="cart-icon-symbol">📦</span>
            <span className="cart-text">Quản lý</span>
          </div>

          {/* Nút thêm sản phẩm - nằm cạnh nút quản lý */}
          <button 
            className="add-product-btn" 
            onClick={() => navigate('/add-product')}
          >
            ➕ Thêm sản phẩm
          </button>

          {/* Nút preview user - xem như khách hàng */}
          <button 
            className="preview-user-btn" 
            onClick={() => navigate('/user')}
            title="Xem như khách hàng"
          >
            👁️ Preview User
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

