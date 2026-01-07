import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { productService } from '../services/mockApi'
import './ManageProducts.css'

/**
 * Trang ManageProducts - Trang quản lý sản phẩm
 * Cho phép xem, sửa, xóa các sản phẩm đã thêm vào database
 */
function ManageProducts() {
  const navigate = useNavigate()
  const location = useLocation()
  const productRefs = useRef({})

  // State để lưu danh sách sản phẩm
  const [products, setProducts] = useState([])
  
  // State để quản lý trạng thái loading
  const [loading, setLoading] = useState(true)

  // State để lưu sản phẩm đang được chỉnh sửa
  const [editingProduct, setEditingProduct] = useState(null)

  // State để lưu form chỉnh sửa
  const [editForm, setEditForm] = useState({
    name: '',
    price: '',
    discount: '',
    quantity: '',
    category: '',
    image: ''
  })

  /**
   * useEffect: Tải danh sách sản phẩm khi component mount
   */
  useEffect(() => {
    loadProducts()
  }, [])

  /**
   * useEffect: Scroll đến sản phẩm được chọn nếu có
   */
  useEffect(() => {
    if (location.state?.selectedProductId && products.length > 0) {
      const productId = location.state.selectedProductId
      const productElement = productRefs.current[productId]
      
      if (productElement) {
        // Scroll đến sản phẩm sau một chút delay để đảm bảo DOM đã render
        setTimeout(() => {
          productElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          })
          // Highlight sản phẩm
          productElement.style.backgroundColor = '#fff5f3'
          setTimeout(() => {
            productElement.style.backgroundColor = ''
          }, 2000)
        }, 100)
      }
    }
  }, [products, location.state])

  /**
   * Hàm tải danh sách sản phẩm từ API
   */
  const loadProducts = async () => {
    try {
      setLoading(true)
      const data = await productService.getAllProducts()
      setProducts(data)
    } catch (error) {
      console.error('Lỗi khi tải sản phẩm:', error)
      alert('Có lỗi xảy ra khi tải danh sách sản phẩm!')
    } finally {
      setLoading(false)
    }
  }

  /**
   * Hàm xóa sản phẩm
   */
  const handleDelete = async (productId) => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      try {
        await productService.deleteProduct(productId)
        alert('Xóa sản phẩm thành công!')
        // Tải lại danh sách sau khi xóa
        loadProducts()
      } catch (error) {
        console.error('Lỗi khi xóa sản phẩm:', error)
        alert('Có lỗi xảy ra khi xóa sản phẩm!')
      }
    }
  }

  /**
   * Hàm bắt đầu chỉnh sửa sản phẩm
   */
  const handleEdit = (product) => {
    setEditingProduct(product.id)
    setEditForm({
      name: product.name || '',
      // Convert number sang string để có thể dùng .trim() và xử lý như text input
      price: product.price ? String(product.price) : '',
      discount: product.discount ? String(product.discount) : '0',
      quantity: product.quantity ? String(product.quantity) : '',
      category: product.category || '',
      image: product.image || ''
    })
  }

  /**
   * Hàm hủy chỉnh sửa
   */
  const handleCancelEdit = () => {
    setEditingProduct(null)
    setEditForm({
      name: '',
      price: '',
      discount: '',
      quantity: '',
      category: '',
      image: ''
    })
  }

  /**
   * Hàm xử lý khi thay đổi input trong form chỉnh sửa
   */
  const handleEditFormChange = (event) => {
    const { name, value } = event.target
    
    // Xử lý đặc biệt cho các trường số - chỉ cho phép số dương
    // price, discount, quantity đều chỉ cho phép số
    if (name === 'price' || name === 'discount' || name === 'quantity') {
      // Loại bỏ tất cả ký tự không phải số
      const numericValue = value.replace(/[^0-9]/g, '')
      
      if (numericValue === '' || (numericValue && parseFloat(numericValue) >= 0)) {
        setEditForm(prev => ({
          ...prev,
          [name]: numericValue
        }))
      } else {
        return
      }
    } else {
      setEditForm(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  /**
   * Hàm xử lý khi nhấn phím trong các ô số (giá, giảm giá, số lượng)
   */
  const handleNumericKeyPress = (event) => {
    const char = String.fromCharCode(event.which || event.keyCode)
    if (!/[0-9]/.test(char)) {
      event.preventDefault()
    }
  }

  /**
   * Hàm lưu thay đổi sản phẩm
   */
  const handleSaveEdit = async (productId) => {
    try {
      // Validate
      if (!editForm.name.trim()) {
        alert('Vui lòng nhập tên sản phẩm!')
        return
      }

      // Validate giá - chỉ cho phép số dương
      // Convert sang string trước khi kiểm tra (vì có thể là number hoặc string)
      const priceStr = String(editForm.price || '').trim()
      if (!priceStr || priceStr === '') {
        alert('Vui lòng nhập giá sản phẩm!')
        return
      }
      
      const price = parseFloat(priceStr)
      if (isNaN(price)) {
        alert('Giá phải là số, không được có chữ!')
        return
      }
      if (price < 0) {
        alert('Giá không được âm!')
        return
      }
      if (price === 0) {
        alert('Giá phải lớn hơn 0!')
        return
      }
      if (!/^\d+$/.test(priceStr)) {
        alert('Giá chỉ được nhập số, không được có chữ hoặc ký tự đặc biệt!')
        return
      }

      // Validate giảm giá - chỉ cho phép số dương, tối đa 49%
      // Convert sang string trước khi kiểm tra
      const discountStr = String(editForm.discount || '').trim()
      if (!discountStr || discountStr === '') {
        alert('Vui lòng nhập phần trăm giảm giá!')
        return
      }
      
      const discount = parseFloat(discountStr)
      if (isNaN(discount)) {
        alert('Giảm giá phải là số, không được có chữ!')
        return
      }
      if (discount < 0) {
        alert('Giảm giá không được âm!')
        return
      }
      if (discount >= 50) {
        alert('Giảm giá phải nhỏ hơn 50% (tối đa 49%)!')
        return
      }
      if (!/^\d+$/.test(discountStr)) {
        alert('Giảm giá chỉ được nhập số, không được có chữ hoặc ký tự đặc biệt!')
        return
      }

      // Validate số lượng - chỉ cho phép số dương
      // Convert sang string trước khi kiểm tra
      const quantityStr = String(editForm.quantity || '').trim()
      if (!quantityStr || quantityStr === '') {
        alert('Vui lòng nhập số lượng!')
        return
      }
      
      const quantity = parseInt(quantityStr)
      if (isNaN(quantity)) {
        alert('Số lượng phải là số, không được có chữ!')
        return
      }
      if (quantity < 0) {
        alert('Số lượng không được âm!')
        return
      }
      if (!/^\d+$/.test(quantityStr)) {
        alert('Số lượng chỉ được nhập số, không được có chữ hoặc ký tự đặc biệt!')
        return
      }

      const updatedProduct = {
        name: editForm.name.trim(),
        price: parseFloat(priceStr), // Dùng priceStr đã được validate
        discount: parseFloat(discountStr), // Dùng discountStr đã được validate
        quantity: parseInt(quantityStr), // Dùng quantityStr đã được validate
        category: (editForm.category || '').trim(),
        image: editForm.image
      }

      await productService.updateProduct(productId, updatedProduct)
      alert('Cập nhật sản phẩm thành công!')
      
      // Tải lại danh sách và hủy chỉnh sửa
      loadProducts()
      handleCancelEdit()
    } catch (error) {
      console.error('Lỗi khi cập nhật sản phẩm:', error)
      alert('Có lỗi xảy ra khi cập nhật sản phẩm!')
    }
  }

  /**
   * Hàm tính giá sau khi giảm
   */
  const calculateDiscountedPrice = (price, discount) => {
    return price * (1 - discount / 100)
  }

  /**
   * Hàm format số tiền theo định dạng Việt Nam
   */
  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price)
  }

  /**
   * Hàm nhóm sản phẩm theo category
   * reduce(): Nhóm các sản phẩm có cùng category vào một object
   */
  const groupProductsByCategory = () => {
    const grouped = products.reduce((acc, product) => {
      // Lấy category, nếu không có thì đặt là "Chưa phân loại"
      const category = (product.category || 'Chưa phân loại').trim()
      
      // Nếu chưa có category này trong object, tạo mảng mới
      if (!acc[category]) {
        acc[category] = []
      }
      
      // Thêm sản phẩm vào mảng của category tương ứng
      acc[category].push(product)
      
      return acc
    }, {})
    
    return grouped
  }

  /**
   * Component để render bảng sản phẩm cho một category
   */
  const renderProductTable = (categoryProducts, categoryName) => {
    return (
      <div className="category-box" key={categoryName}>
        {/* Tên loại sản phẩm ở góc trái trên */}
        <div className="category-box-header">
          <h2 className="category-box-title">{categoryName}</h2>
          <span className="category-product-count">
            ({categoryProducts.length} sản phẩm)
          </span>
        </div>
        
        {/* Bảng sản phẩm */}
        <div className="products-table">
          <table>
            <thead>
              <tr>
                <th>Ảnh</th>
                <th>Tên sản phẩm</th>
                <th>Giá gốc</th>
                <th>Giảm giá</th>
                <th>Giá sau giảm</th>
                <th>Số lượng</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {categoryProducts.map((product) => {
                const discountedPrice = calculateDiscountedPrice(
                  product.price,
                  product.discount || 0
                )

                // Nếu đang chỉnh sửa sản phẩm này
                if (editingProduct === product.id) {
                  return (
                    <tr key={product.id} className="editing-row">
                      <td>
                        <img 
                          src={editForm.image} 
                          alt={editForm.name}
                          className="product-thumbnail"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          name="name"
                          value={editForm.name}
                          onChange={handleEditFormChange}
                          className="edit-input"
                        />
                      </td>
                        <td>
                          <input
                            type="text"
                            name="price"
                            value={editForm.price}
                            onChange={handleEditFormChange}
                            onKeyPress={handleNumericKeyPress}
                            className="edit-input"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            placeholder="Chỉ số dương"
                          />
                        </td>
                      <td>
                        <input
                          type="text"
                          name="discount"
                          value={editForm.discount}
                          onChange={handleEditFormChange}
                          onKeyPress={handleNumericKeyPress}
                          className="edit-input"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          placeholder="0-49"
                        />
                      </td>
                      <td>
                        {formatPrice(
                          calculateDiscountedPrice(
                            parseFloat(editForm.price) || 0,
                            parseFloat(editForm.discount) || 0
                          )
                        )}
                      </td>
                      <td>
                        <input
                          type="text"
                          name="quantity"
                          value={editForm.quantity}
                          onChange={handleEditFormChange}
                          onKeyPress={handleNumericKeyPress}
                          className="edit-input"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          placeholder="Chỉ số dương"
                        />
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-save"
                            onClick={() => handleSaveEdit(product.id)}
                          >
                            💾 Lưu
                          </button>
                          <button
                            className="btn-cancel"
                            onClick={handleCancelEdit}
                          >
                            ❌ Hủy
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                }

                // Hiển thị bình thường
                return (
                  <tr 
                    key={product.id}
                    ref={(el) => {
                      if (el) productRefs.current[product.id] = el
                    }}
                  >
                    <td>
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="product-thumbnail"
                      />
                    </td>
                    <td>{product.name}</td>
                    <td>{formatPrice(product.price)}</td>
                    <td>{product.discount || 0}%</td>
                    <td className="discounted-price">
                      {formatPrice(discountedPrice)}
                    </td>
                    <td>{product.quantity || 0}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(product)}
                        >
                          ✏️ Sửa
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(product.id)}
                        >
                          🗑️ Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="manage-products-page">
        <div className="container">
          <p>Đang tải danh sách sản phẩm...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="manage-products-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Quản lý sản phẩm</h1>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/add-product')}
          >
            ➕ Thêm sản phẩm mới
          </button>
        </div>

        {products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <p>Chưa có sản phẩm nào</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/add-product')}
            >
              Thêm sản phẩm đầu tiên
            </button>
          </div>
        ) : (
          <div className="categories-container">
            {/* Nhóm sản phẩm theo category và hiển thị từng box */}
            {Object.entries(groupProductsByCategory()).map(([categoryName, categoryProducts]) =>
              renderProductTable(categoryProducts, categoryName)
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ManageProducts

