import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { productService } from '../services/mockApi'
import { useCategory } from '../context/CategoryContext'
import './SuggestedProducts.css'

/**
 * Component SuggestedProducts - Hàng 4
 * Hiển thị danh sách sản phẩm gợi ý được lấy ngẫu nhiên từ database
 * Có thể lọc sản phẩm theo category được chọn
 */
function SuggestedProducts() {
  const navigate = useNavigate()
  // useLocation: Hook để lấy thông tin về route hiện tại
  const location = useLocation()
  // Kiểm tra xem có đang ở trang user view không
  const isUserView = location.pathname === '/user'
  
  // State để lưu danh sách sản phẩm gợi ý
  const [products, setProducts] = useState([])
  
  // State để quản lý trạng thái loading
  const [loading, setLoading] = useState(true)

  // useCategory: Lấy selectedCategory từ Context để lọc sản phẩm
  const { selectedCategory } = useCategory()

  // useEffect: chạy khi component mount và mỗi khi selectedCategory thay đổi
  useEffect(() => {
    loadSuggestedProducts()
  }, [selectedCategory]) // Chạy lại khi selectedCategory thay đổi

  /**
   * Hàm để tải và hiển thị sản phẩm gợi nhiên ngẫu nhiên
   * Math.random(): tạo số ngẫu nhiên từ 0 đến 1
   * sort(() => Math.random() - 0.5): sắp xếp mảng một cách ngẫu nhiên
   * slice(0, 8): lấy 8 sản phẩm đầu tiên sau khi đã shuffle
   * filter(): Lọc sản phẩm theo category nếu có selectedCategory
   */
  const loadSuggestedProducts = async () => {
    try {
      setLoading(true)
      // Lấy tất cả sản phẩm từ API
      let allProducts = await productService.getAllProducts()
      
      // Nếu chưa có sản phẩm trong database, sử dụng dữ liệu mẫu
      if (allProducts.length === 0) {
        allProducts = generateSampleProducts()
      }

      // Lọc sản phẩm theo category nếu có selectedCategory
      // filter(): Tạo mảng mới chỉ chứa các phần tử thỏa mãn điều kiện
      // trim(): Loại bỏ khoảng trắng thừa ở đầu và cuối
      // toLowerCase(): Chuyển về chữ thường để so sánh không phân biệt hoa thường
      if (selectedCategory && selectedCategory !== 'Tất cả') {
        const selectedCat = selectedCategory.trim()
        
        allProducts = allProducts.filter(product => {
          const productCategory = (product.category || '').trim()
          return productCategory.toLowerCase() === selectedCat.toLowerCase()
        })
      }

      // Shuffle mảng để lấy sản phẩm ngẫu nhiên
      const shuffled = [...allProducts].sort(() => Math.random() - 0.5)
      // Lấy 8 sản phẩm đầu tiên (hoặc tất cả nếu ít hơn 8)
      setProducts(shuffled.slice(0, 8))
    } catch (error) {
      console.error('Lỗi khi tải sản phẩm gợi ý:', error)
      // Nếu API lỗi, sử dụng dữ liệu mẫu
      let sampleProducts = generateSampleProducts()
      if (selectedCategory && selectedCategory !== 'Tất cả') {
        sampleProducts = sampleProducts.filter(product => {
          const productCategory = (product.category || '').trim()
          const selectedCat = selectedCategory.trim()
          return productCategory.toLowerCase() === selectedCat.toLowerCase()
        })
      }
      setProducts(sampleProducts)
    } finally {
      setLoading(false)
    }
  }

  /**
   * Hàm tạo dữ liệu sản phẩm mẫu khi chưa có dữ liệu từ API
   * Dữ liệu này sẽ được thay thế khi bạn thêm sản phẩm thật vào MockAPI
   */
  const generateSampleProducts = () => {
    return [
      {
        id: 1,
        name: 'Áo thun nam',
        price: 150000,
        discount: 20,
        image: 'https://via.placeholder.com/200x200/ee4d2d/ffffff?text=Áo+thun',
        quantity: 10,
        category: 'Quần áo'
      },
      {
        id: 2,
        name: 'Điện thoại Samsung',
        price: 5000000,
        discount: 15,
        image: 'https://via.placeholder.com/200x200/4ecdc4/ffffff?text=Điện+thoại',
        quantity: 5,
        category: 'Đồ điện tử'
      },
      {
        id: 3,
        name: 'Nồi cơm điện',
        price: 800000,
        discount: 25,
        image: 'https://via.placeholder.com/200x200/95a5a6/ffffff?text=Nồi+cơm',
        quantity: 8,
        category: 'Đồ gia dụng'
      },
      {
        id: 4,
        name: 'Quần jean nữ',
        price: 300000,
        discount: 30,
        image: 'https://via.placeholder.com/200x200/3498db/ffffff?text=Quần+jean',
        quantity: 12,
        category: 'Quần áo'
      },
      {
        id: 5,
        name: 'Tai nghe Bluetooth',
        price: 500000,
        discount: 20,
        image: 'https://via.placeholder.com/200x200/e74c3c/ffffff?text=Tai+nghe',
        quantity: 15,
        category: 'Đồ điện tử'
      },
      {
        id: 6,
        name: 'Máy lọc nước',
        price: 2000000,
        discount: 10,
        image: 'https://via.placeholder.com/200x200/2ecc71/ffffff?text=Máy+lọc',
        quantity: 3,
        category: 'Đồ gia dụng'
      },
      {
        id: 7,
        name: 'Giày thể thao',
        price: 600000,
        discount: 35,
        image: 'https://via.placeholder.com/200x200/f39c12/ffffff?text=Giày',
        quantity: 20,
        category: 'Quần áo'
      },
      {
        id: 8,
        name: 'Túi xách nữ',
        price: 400000,
        discount: 25,
        image: 'https://via.placeholder.com/200x200/9b59b6/ffffff?text=Túi+xách',
        quantity: 7,
        category: 'Quần áo'
      }
    ]
  }

  /**
   * Hàm tính giá sau khi giảm
   * price: giá gốc
   * discount: phần trăm giảm giá
   */
  const calculateDiscountedPrice = (price, discount) => {
    return price * (1 - discount / 100)
  }

  /**
   * Hàm format số tiền theo định dạng Việt Nam
   * toLocaleString('vi-VN'): format số theo chuẩn Việt Nam
   */
  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price)
  }

  /**
   * Hàm xử lý khi click vào sản phẩm
   * Nếu ở chế độ user view: hiển thị thông báo "Mua hàng" (sẽ cập nhật sau)
   * Nếu ở chế độ quản lý: Navigate đến trang quản lý sản phẩm
   */
  const handleProductClick = (product) => {
    if (isUserView) {
      // Ở chế độ user view: hiển thị thông báo mua hàng
      alert('Tính năng mua hàng sẽ được cập nhật sau!')
    } else {
      // Ở chế độ quản lý: Navigate đến trang quản lý sản phẩm
      navigate('/manage-products', { 
        state: { 
          selectedProductId: product.id,
          scrollToProduct: true 
        } 
      })
    }
  }

  if (loading) {
    return (
      <div className="suggested-products-section">
        <div className="container">
          <p>Đang tải sản phẩm gợi ý...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="suggested-products-section">
      <div className="container">
        <h2 className="section-title">
          {selectedCategory ? `Sản phẩm: ${selectedCategory}` : 'Sản phẩm gợi ý'}
        </h2>
        
        {/* Grid hiển thị sản phẩm */}
        <div className="products-grid">
          {products.map((product) => {
            const discountedPrice = calculateDiscountedPrice(product.price, product.discount || 0)
            
            return (
              <div
                key={product.id}
                className="product-card"
                onClick={() => handleProductClick(product)}
              >
                {/* Ảnh sản phẩm */}
                <div className="product-image-wrapper">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-image"
                  />
                  
                  {/* Badge giảm giá */}
                  {product.discount && product.discount > 0 && (
                    <div className="discount-badge">
                      -{product.discount}%
                    </div>
                  )}
                </div>
                
                {/* Thông tin sản phẩm */}
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  
                  {/* Giá */}
                  <div className="product-price">
                    {product.discount && product.discount > 0 ? (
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
                  
                  {/* Số lượng còn lại */}
                  <div className="product-quantity">
                    Còn lại: {product.quantity || 0} sản phẩm
                  </div>
                  
                  {/* Nút quản lý hoặc mua hàng tùy theo chế độ */}
                  <button
                    className={isUserView ? "buy-product-btn" : "manage-product-btn"}
                    onClick={(e) => {
                      e.stopPropagation()
                      handleProductClick(product)
                    }}
                  >
                    {isUserView ? '🛒 Mua' : '✏️ Quản lý'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default SuggestedProducts

