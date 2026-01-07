import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { productService } from '../services/mockApi'
import './SearchResults.css'

/**
 * Trang kết quả tìm kiếm
 * Hiển thị các sản phẩm phù hợp với từ khóa tìm kiếm
 */
function SearchResults() {
  const navigate = useNavigate()
  // useSearchParams: Hook để lấy query parameters từ URL
  // Ví dụ: /search?q=điện+thoại → searchParams.get('q') = 'điện thoại'
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') || '' // Lấy từ khóa tìm kiếm từ URL

  // State để lưu danh sách sản phẩm tìm được
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  // useEffect: Tìm kiếm sản phẩm khi component mount hoặc searchQuery thay đổi
  useEffect(() => {
    if (searchQuery.trim()) {
      searchProducts(searchQuery)
    } else {
      setProducts([])
      setLoading(false)
    }
  }, [searchQuery])

  /**
   * Hàm tìm kiếm sản phẩm theo từ khóa
   * includes(): Kiểm tra xem chuỗi có chứa từ khóa không (không phân biệt hoa thường)
   */
  const searchProducts = async (query) => {
    try {
      setLoading(true)
      // Lấy tất cả sản phẩm từ API
      let allProducts = await productService.getAllProducts()

      // Nếu không có sản phẩm, trả về mảng rỗng
      if (allProducts.length === 0) {
        setProducts([])
        setLoading(false)
        return
      }

      // Chuyển query về chữ thường để so sánh không phân biệt hoa thường
      const lowerQuery = query.toLowerCase().trim()

      // Lọc sản phẩm theo tên hoặc category
      // filter(): Tạo mảng mới chỉ chứa các phần tử thỏa mãn điều kiện
      const filteredProducts = allProducts.filter(product => {
        const productName = (product.name || '').toLowerCase()
        const productCategory = (product.category || '').toLowerCase()
        
        // Tìm kiếm trong tên sản phẩm hoặc category
        return productName.includes(lowerQuery) || productCategory.includes(lowerQuery)
      })

      setProducts(filteredProducts)
    } catch (error) {
      console.error('Lỗi khi tìm kiếm sản phẩm:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  /**
   * Hàm xử lý khi click vào sản phẩm
   * Navigate đến trang quản lý sản phẩm và highlight sản phẩm được chọn
   */
  const handleProductClick = (product) => {
    navigate('/manage-products', { state: { productId: product.id } })
  }

  /**
   * Hàm format giá tiền theo định dạng Việt Nam
   */
  const formatPrice = (price) => {
    if (!price) return ''
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price)
  }

  /**
   * Hàm tính giá sau khi giảm
   */
  const calculateDiscountedPrice = (price, discount) => {
    if (!price || !discount) return price
    return price * (1 - discount / 100)
  }

  return (
    <div className="search-results-page">
      <div className="container">
        {/* Tiêu đề trang */}
        <div className="search-header">
          <h1 className="search-title">
            {searchQuery ? `Kết quả tìm kiếm cho "${searchQuery}"` : 'Tìm kiếm sản phẩm'}
          </h1>
          {searchQuery && (
            <p className="search-count">
              Tìm thấy {products.length} sản phẩm
            </p>
          )}
        </div>

        {/* Loading state */}
        {loading && (
          <div className="loading-container">
            <p>Đang tìm kiếm...</p>
          </div>
        )}

        {/* Kết quả tìm kiếm */}
        {!loading && (
          <>
            {products.length === 0 ? (
              // Không tìm thấy sản phẩm
              <div className="no-results">
                <p className="no-results-text">
                  {searchQuery 
                    ? `Không tìm thấy sản phẩm nào cho "${searchQuery}"`
                    : 'Vui lòng nhập từ khóa tìm kiếm'
                  }
                </p>
                <button 
                  className="back-button"
                  onClick={() => navigate('/')}
                >
                  ← Về trang chủ
                </button>
              </div>
            ) : (
              // Hiển thị danh sách sản phẩm
              <div className="products-grid">
                {products.map((product) => {
                  const discountedPrice = calculateDiscountedPrice(product.price, product.discount)
                  
                  return (
                    <div
                      key={product.id}
                      className="product-card"
                      onClick={() => handleProductClick(product)}
                    >
                      {/* Ảnh sản phẩm */}
                      <div className="product-image-wrapper">
                        <img
                          src={product.image || 'https://via.placeholder.com/200x200'}
                          alt={product.name}
                          className="product-image"
                        />
                        {/* Badge giảm giá */}
                        {product.discount > 0 && (
                          <span className="discount-badge">
                            -{product.discount}%
                          </span>
                        )}
                      </div>

                      {/* Thông tin sản phẩm */}
                      <div className="product-info">
                        <h3 className="product-name">{product.name}</h3>
                        
                        {/* Giá sản phẩm */}
                        <div className="product-price">
                          {product.discount > 0 ? (
                            <>
                              <span className="original-price">
                                {formatPrice(product.price)}
                              </span>
                              <span className="discounted-price">
                                {formatPrice(discountedPrice)}
                              </span>
                            </>
                          ) : (
                            <span className="current-price">
                              {formatPrice(product.price)}
                            </span>
                          )}
                        </div>

                        {/* Số lượng */}
                        <p className="product-quantity">
                          Còn lại: {product.quantity || 0} sản phẩm
                        </p>

                        {/* Category */}
                        {product.category && (
                          <span className="product-category">
                            {product.category}
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default SearchResults

