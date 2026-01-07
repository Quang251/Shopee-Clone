import React, { useState, useEffect } from 'react'
import { categoryService } from '../services/mockApi'
import { useCategory } from '../context/CategoryContext'
import './Categories.css'

/**
 * Component Categories - Hàng 3
 * Hiển thị danh mục sản phẩm để người dùng có thể tìm sản phẩm theo thể loại
 * Ví dụ: Quần áo, Đồ điện tử, Đồ gia dụng, v.v.
 */
function Categories() {
  // State để lưu danh sách danh mục
  const [categories, setCategories] = useState([])
  
  // State để quản lý trạng thái loading (đang tải dữ liệu)
  const [loading, setLoading] = useState(true)

  // useCategory: Custom hook để lấy selectedCategory và setSelectedCategory từ Context
  // Khi click vào category, sẽ set selectedCategory để SuggestedProducts có thể lọc
  const { selectedCategory, setSelectedCategory } = useCategory()

  // useEffect với dependency array rỗng []: chỉ chạy 1 lần khi component mount
  useEffect(() => {
    // Hàm async để lấy danh mục từ API
    const fetchCategories = async () => {
      try {
        setLoading(true) // Bắt đầu loading
        // Gọi API để lấy danh sách danh mục
        const data = await categoryService.getAllCategories()
        
        // Kiểm tra nếu API trả về mảng rỗng hoặc không có dữ liệu
        // Thì sử dụng danh mục mặc định
        if (!data || data.length === 0) {
          const defaultCategories = [
            { id: 1, name: 'Quần áo', icon: '👕' },
            { id: 2, name: 'Đồ điện tử', icon: '📱' },
            { id: 3, name: 'Đồ gia dụng', icon: '🏠' },
            { id: 4, name: 'Mỹ phẩm', icon: '💄' }
          ]
          setCategories(defaultCategories)
        } else {
          setCategories(data) // Cập nhật state với dữ liệu nhận được
        }
      } catch (error) {
        console.error('Lỗi khi tải danh mục:', error)
        // Nếu có lỗi, sử dụng danh mục mặc định
        const defaultCategories = [
          { id: 1, name: 'Quần áo', icon: '👕' },
          { id: 2, name: 'Đồ điện tử', icon: '📱' },
          { id: 3, name: 'Đồ gia dụng', icon: '🏠' },
          { id: 4, name: 'Thực phẩm', icon: '🍔' },
          { id: 5, name: 'Mỹ phẩm', icon: '💄' }
        ]
        setCategories(defaultCategories)
      } finally {
        setLoading(false) // Kết thúc loading dù thành công hay thất bại
      }
    }

    fetchCategories()
  }, []) // [] nghĩa là chỉ chạy 1 lần khi component được render lần đầu

  /**
   * Hàm xử lý khi click vào một danh mục
   * setSelectedCategory: Cập nhật category được chọn trong Context
   * Nếu click lại category đang chọn, sẽ bỏ chọn (set về null) để hiển thị tất cả sản phẩm
   */
  const handleCategoryClick = (categoryName) => {
    if (selectedCategory === categoryName) {
      // Nếu đã chọn rồi, bỏ chọn để hiển thị tất cả sản phẩm
      setSelectedCategory(null)
    } else {
      // Chọn category mới
      setSelectedCategory(categoryName)
    }
  }

  // Hiển thị loading nếu đang tải dữ liệu
  if (loading) {
    return (
      <div className="categories-section">
        <div className="container">
          <p>Đang tải danh mục...</p>
        </div>
      </div>
    )
  }

  // Đảm bảo luôn có ít nhất danh mục mặc định nếu categories rỗng
  const displayCategories = categories.length > 0 
    ? categories 
    : [
        { id: 1, name: 'Quần áo', icon: '👕' },
        { id: 2, name: 'Đồ điện tử', icon: '📱' },
        { id: 3, name: 'Đồ gia dụng', icon: '🏠' },
        { id: 4, name: 'Thực phẩm', icon: '🍔' },
        { id: 5, name: 'Mỹ phẩm', icon: '💄' }
      ]

  return (
    <div className="categories-section">
      <div className="container">
        <h2 className="section-title">Danh mục sản phẩm</h2>
        
        {/* Grid hiển thị các danh mục */}
        <div className="categories-grid">
          {/* Nút "Tất cả" để hiển thị tất cả sản phẩm */}
          <div
            className={`category-card ${selectedCategory === null ? 'active' : ''}`}
            onClick={() => setSelectedCategory(null)}
          >
            <div className="category-icon">🏪</div>
            <div className="category-name">Tất cả</div>
          </div>
          
          {/* Hiển thị các danh mục */}
          {displayCategories.map((category) => (
            <div
              key={category.id || category.name}
              className={`category-card ${selectedCategory === category.name ? 'active' : ''}`}
              onClick={() => handleCategoryClick(category.name)}
            >
              {/* Icon hoặc ảnh của danh mục */}
              <div className="category-icon">
                {category.icon || '📦'}
              </div>
              
              {/* Tên danh mục */}
              <div className="category-name">{category.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Categories

