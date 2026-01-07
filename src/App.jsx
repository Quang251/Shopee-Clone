import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CategoryProvider } from './context/CategoryContext'
import Header from './components/Header'
import Banner from './components/Banner'
import Categories from './components/Categories'
import SuggestedProducts from './components/SuggestedProducts'
import AddProduct from './pages/AddProduct'
import ManageProducts from './pages/ManageProducts'
import SearchResults from './pages/SearchResults'
import UserView from './pages/UserView'
import './App.css'

/**
 * Component chính của ứng dụng
 * Sử dụng React Router để điều hướng giữa các trang
 * CategoryProvider: Cung cấp context để chia sẻ category state giữa các component
 */
function App() {
  return (
    <CategoryProvider>
      <Router>
        <div className="App">
          {/* Routes: Định nghĩa các đường dẫn và component tương ứng */}
          <Routes>
            {/* Trang chủ: hiển thị Header, Banner, Categories và SuggestedProducts */}
            <Route 
              path="/" 
              element={
                <>
                  <Header />
                  <Banner />
                  <Categories />
                  <SuggestedProducts />
                </>
              } 
            />
            
            {/* Trang thêm sản phẩm */}
            <Route path="/add-product" element={<><Header /><AddProduct /></>} />
            
            {/* Trang quản lý sản phẩm */}
            <Route path="/manage-products" element={<><Header /><ManageProducts /></>} />
            
            {/* Trang kết quả tìm kiếm */}
            <Route path="/search" element={<><Header /><SearchResults /></>} />
            
            {/* Trang User View - Preview cho khách hàng (không có Header component) */}
            <Route path="/user" element={<UserView />} />
          </Routes>
        </div>
      </Router>
    </CategoryProvider>
  )
}

export default App

