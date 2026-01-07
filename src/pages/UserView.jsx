import React from 'react'
import { useNavigate } from 'react-router-dom'
import Banner from '../components/Banner'
import Categories from '../components/Categories'
import SuggestedProducts from '../components/SuggestedProducts'
import './UserView.css'

/**
 * Trang User View - Preview cho người quản lý xem như khách hàng
 * Hiển thị trang chủ với giao diện dành cho khách hàng (không có nút quản lý)
 */
function UserView() {
  const navigate = useNavigate()

  return (
    <div className="user-view-page">
      {/* Header đơn giản cho user view */}
      <header className="user-header">
        <div className="user-header-container">
          {/* Logo - khi click sẽ về trang chủ user */}
          <div className="user-logo" onClick={() => navigate('/user')}>
            <h1>🛒 Shopee Clone</h1>
          </div>

          {/* Thanh tìm kiếm */}
          <div className="user-search-bar">
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm, danh mục..."
              className="user-search-input"
              readOnly
            />
            <button className="user-search-button" disabled>
              🔍
            </button>
          </div>

          {/* Container cho các nút bên phải */}
          <div className="user-header-actions">
            {/* Nút giỏ hàng */}
            <button 
              className="cart-btn"
              onClick={() => alert('Tính năng giỏ hàng sẽ được cập nhật sau!')}
              title="Giỏ hàng"
            >
              🛒 Giỏ hàng
            </button>

            {/* Nút quay lại chế độ quản lý */}
            <button 
              className="back-to-admin-btn"
              onClick={() => navigate('/')}
              title="Quay lại chế độ quản lý"
            >
              👤 Quản lý
            </button>
          </div>
        </div>
      </header>

      {/* Nội dung trang chủ cho user */}
      <div className="user-content">
        <Banner />
        <Categories />
        <SuggestedProducts />
      </div>
    </div>
  )
}

export default UserView

