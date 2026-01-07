import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { productService, categoryService } from '../services/mockApi'
import './AddProduct.css'

/**
 * Trang AddProduct - Trang thêm sản phẩm mới
 * Bao gồm:
 * - Tên sản phẩm
 * - Giá (không được âm, không có chữ)
 * - Discount (tối thiểu 50%)
 * - Ảnh sản phẩm (góc trái to, thông tin bên phải)
 * - Số lượng (không được âm)
 */
function AddProduct() {
  const navigate = useNavigate()

  // State để quản lý thông tin sản phẩm
  // useState: Hook để tạo và quản lý state trong functional component
  const [formData, setFormData] = useState({
    name: '',           // Tên sản phẩm
    price: '',          // Giá sản phẩm (dạng string để dễ validate)
    discount: 0,        // Phần trăm giảm giá (mặc định 0%, tối đa 49%)
    quantity: '',       // Số lượng (dạng string để dễ validate)
    category: '',       // Loại sản phẩm (danh mục)
    image: null,        // File ảnh hoặc URL ảnh
    imagePreview: ''    // URL preview ảnh để hiển thị
  })

  // State để lưu danh sách categories
  const [categories, setCategories] = useState([])

  // State để quản lý lỗi validation
  const [errors, setErrors] = useState({})

  // State để quản lý trạng thái đang submit
  const [isSubmitting, setIsSubmitting] = useState(false)

  // useEffect: Lấy danh sách categories khi component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryService.getAllCategories()
        
        // Nếu API trả về mảng rỗng hoặc không có dữ liệu, sử dụng danh mục mặc định
        if (!data || data.length === 0) {
          const defaultCategories = [
            { id: 1, name: 'Quần áo', icon: '👕' },
            { id: 2, name: 'Đồ điện tử', icon: '📱' },
            { id: 3, name: 'Đồ gia dụng', icon: '🏠' },
            { id: 4, name: 'Mỹ phẩm', icon: '💄' }
          ]
          setCategories(defaultCategories)
        } else {
          setCategories(data)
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
      }
    }
    fetchCategories()
  }, [])

  /**
   * Hàm xử lý khi thay đổi input
   * event.target.name: tên của input (name, price, discount, quantity)
   * event.target.value: giá trị mới của input
   */
  const handleInputChange = (event) => {
    const { name, value } = event.target
    
    // Xử lý đặc biệt cho các trường số - chỉ cho phép số dương
    // price, discount, quantity đều chỉ cho phép số
    if (name === 'price' || name === 'discount' || name === 'quantity') {
      // Loại bỏ tất cả ký tự không phải số (bao gồm chữ, dấu âm, dấu phẩy, v.v.)
      // Chỉ giữ lại số
      const numericValue = value.replace(/[^0-9]/g, '')
      
      // Nếu có giá trị và là số hợp lệ
      if (numericValue === '' || (numericValue && parseFloat(numericValue) >= 0)) {
        setFormData(prev => ({
          ...prev,
          [name]: numericValue
        }))
      } else {
        // Không cập nhật nếu giá trị không hợp lệ
        return
      }
    } else if (name === 'category') {
      // Xử lý riêng cho category - trim và log để debug
      const trimmedValue = value.trim()
      console.log('📝 Category được chọn:', {
        original: value,
        trimmed: trimmedValue,
        length: trimmedValue.length,
        isEmpty: !trimmedValue
      })
      
      setFormData(prev => ({
        ...prev,
        [name]: value // Giữ nguyên value từ select, sẽ trim khi submit
      }))
    } else {
      // Các trường khác xử lý bình thường
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }

    // Xóa lỗi của field này khi người dùng bắt đầu nhập lại
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  /**
   * Hàm xử lý khi nhấn phím trong các ô số (giá, giảm giá, số lượng)
   * Ngăn nhập các ký tự không phải số
   */
  const handleNumericKeyPress = (event) => {
    // Chỉ cho phép số (0-9)
    // key: phím được nhấn
    // charCode: mã ASCII của ký tự
    const char = String.fromCharCode(event.which || event.keyCode)
    
    // Nếu không phải số, ngăn nhập
    if (!/[0-9]/.test(char)) {
      event.preventDefault()
    }
  }

  /**
   * Hàm nén và resize ảnh để giảm kích thước
   * Canvas API: Dùng để vẽ và xử lý ảnh trong browser
   * toBlob: Convert canvas thành blob với chất lượng nén
   */
  /**
   * Hàm nén và resize ảnh để giảm kích thước
   * maxWidth/maxHeight: Kích thước tối đa (pixel)
   * quality: Chất lượng nén (0.1 - 1.0), càng thấp càng nhỏ nhưng chất lượng kém hơn
   */
  const compressImage = (file, maxWidth = 600, maxHeight = 600, quality = 0.6) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      
      reader.onload = (e) => {
        const img = new Image()
        
        img.onload = () => {
          // Tính toán kích thước mới giữ nguyên tỷ lệ
          let width = img.width
          let height = img.height
          
          if (width > height) {
            if (width > maxWidth) {
              height = (height * maxWidth) / width
              width = maxWidth
            }
          } else {
            if (height > maxHeight) {
              width = (width * maxHeight) / height
              height = maxHeight
            }
          }
          
          // Tạo canvas để vẽ ảnh đã resize
          const canvas = document.createElement('canvas')
          canvas.width = width
          canvas.height = height
          
          const ctx = canvas.getContext('2d')
          ctx.drawImage(img, 0, 0, width, height)
          
          // Convert canvas thành blob với chất lượng nén
          canvas.toBlob(
            (blob) => {
              if (blob) {
                resolve(blob)
              } else {
                reject(new Error('Không thể nén ảnh'))
              }
            },
            'image/jpeg', // Format JPEG để nén tốt hơn
            quality // Chất lượng 0.7 (70%) để giảm kích thước
          )
        }
        
        img.onerror = reject
        img.src = e.target.result
      }
      
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  /**
   * Hàm xử lý khi chọn ảnh từ máy tính
   * FileReader: API của browser để đọc file
   * readAsDataURL: đọc file và convert thành base64 string
   */
  const handleImageChange = async (event) => {
    const file = event.target.files[0]
    
    if (file) {
      // Kiểm tra loại file có phải là ảnh không
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({
          ...prev,
          image: 'Vui lòng chọn file ảnh'
        }))
        return
      }

      // Kiểm tra kích thước file (tối đa 2MB để tránh lỗi 413)
      // MockAPI có giới hạn kích thước request, nên giảm giới hạn xuống
      if (file.size > 2 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          image: 'Kích thước ảnh không được vượt quá 2MB. Vui lòng chọn ảnh nhỏ hơn.'
        }))
        return
      }

      try {
        // Nén ảnh trước khi convert sang base64
        console.log('📷 Bắt đầu nén ảnh...', {
          originalSize: (file.size / 1024).toFixed(2) + ' KB'
        })
        
        const compressedBlob = await compressImage(file)
        
        console.log('✅ Ảnh đã được nén:', {
          originalSize: (file.size / 1024).toFixed(2) + ' KB',
          compressedSize: (compressedBlob.size / 1024).toFixed(2) + ' KB',
          reduction: ((1 - compressedBlob.size / file.size) * 100).toFixed(1) + '%'
        })
        
        // Convert blob đã nén sang base64
        const reader = new FileReader()
        
        reader.onload = (e) => {
          const base64Image = e.target.result
          
          // Log kích thước ảnh sau khi nén
          console.log('📷 Kích thước ảnh base64:', {
            fileSize: (file.size / 1024).toFixed(2) + ' KB',
            compressedSize: (compressedBlob.size / 1024).toFixed(2) + ' KB',
            base64Size: (base64Image.length / 1024).toFixed(2) + ' KB',
            base64SizeMB: (base64Image.length / 1024 / 1024).toFixed(2) + ' MB'
          })
          
          // Kiểm tra nếu base64 vẫn quá lớn (>80KB)
          if (base64Image.length > 80 * 1024) {
            console.warn('⚠️ Ảnh vẫn còn lớn (' + (base64Image.length / 1024).toFixed(2) + ' KB), có thể gây lỗi 413')
            // Cảnh báo nhưng vẫn cho phép, người dùng có thể thử lại với ảnh nhỏ hơn
          }
          
          setFormData(prev => ({
            ...prev,
            image: compressedBlob, // Lưu blob đã nén
            imagePreview: base64Image // URL base64 của ảnh đã nén
          }))
          
          // Xóa lỗi nếu có
          if (errors.image) {
            setErrors(prev => ({
              ...prev,
              image: ''
            }))
          }
        }
        
        reader.onerror = () => {
          setErrors(prev => ({
            ...prev,
            image: 'Lỗi khi đọc file ảnh'
          }))
        }
        
        reader.readAsDataURL(compressedBlob)
        
      } catch (error) {
        console.error('❌ Lỗi khi nén ảnh:', error)
        setErrors(prev => ({
          ...prev,
          image: 'Lỗi khi xử lý ảnh. Vui lòng thử lại với ảnh khác.'
        }))
      }
    }
  }

  /**
   * Hàm validate form trước khi submit
   * Trả về true nếu hợp lệ, false nếu có lỗi
   */
  const validateForm = () => {
    const newErrors = {}

    // Validate tên sản phẩm
    if (!formData.name.trim()) {
      newErrors.name = 'Vui lòng nhập tên sản phẩm'
    }

    // Validate giá - chỉ cho phép số dương
    const price = parseFloat(formData.price)
    if (!formData.price || formData.price.trim() === '') {
      newErrors.price = 'Vui lòng nhập giá sản phẩm'
    } else if (isNaN(price)) {
      newErrors.price = 'Giá phải là số, không được có chữ'
    } else if (price < 0) {
      newErrors.price = 'Giá không được âm'
    } else if (price === 0) {
      newErrors.price = 'Giá phải lớn hơn 0'
    } else if (!/^\d+$/.test(formData.price.trim())) {
      // Kiểm tra xem có ký tự không phải số không
      newErrors.price = 'Giá chỉ được nhập số, không được có chữ hoặc ký tự đặc biệt'
    }

    // Validate discount - phải nhỏ hơn 50% (tối đa 49%), chỉ cho phép số dương
    const discount = parseFloat(formData.discount)
    if (!formData.discount || formData.discount.trim() === '') {
      newErrors.discount = 'Vui lòng nhập phần trăm giảm giá'
    } else if (isNaN(discount)) {
      newErrors.discount = 'Giảm giá phải là số, không được có chữ'
    } else if (discount < 0) {
      newErrors.discount = 'Giảm giá không được âm'
    } else if (discount >= 50) {
      newErrors.discount = 'Giảm giá phải nhỏ hơn 50% (tối đa 49%)'
    } else if (!/^\d+$/.test(formData.discount.trim())) {
      newErrors.discount = 'Giảm giá chỉ được nhập số, không được có chữ hoặc ký tự đặc biệt'
    }

    // Validate số lượng - chỉ cho phép số dương
    const quantity = parseInt(formData.quantity)
    if (!formData.quantity || formData.quantity.trim() === '') {
      newErrors.quantity = 'Vui lòng nhập số lượng'
    } else if (isNaN(quantity)) {
      newErrors.quantity = 'Số lượng phải là số, không được có chữ'
    } else if (quantity < 0) {
      newErrors.quantity = 'Số lượng không được âm'
    } else if (!/^\d+$/.test(formData.quantity.trim())) {
      newErrors.quantity = 'Số lượng chỉ được nhập số, không được có chữ hoặc ký tự đặc biệt'
    }

    // Validate category
    if (!formData.category || !formData.category.trim()) {
      newErrors.category = 'Vui lòng chọn loại sản phẩm'
    } else {
      // Debug: Log category để kiểm tra
      console.log('✅ Category hợp lệ:', formData.category.trim())
    }

    // Validate ảnh
    if (!formData.image && !formData.imagePreview) {
      newErrors.image = 'Vui lòng chọn ảnh sản phẩm'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0 // Trả về true nếu không có lỗi
  }

  /**
   * Hàm xử lý khi submit form
   * async/await: cú pháp để xử lý bất đồng bộ (asynchronous)
   */
  const handleSubmit = async (event) => {
    event.preventDefault() // Ngăn form submit mặc định (reload trang)

    // Validate form trước khi submit
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Chuẩn bị dữ liệu để gửi lên API
      // trim(): Loại bỏ khoảng trắng thừa để đảm bảo category được lưu chính xác
      const startTime = Date.now() // Đo thời gian bắt đầu
      
      // Đảm bảo category được trim và không rỗng
      const categoryValue = (formData.category || '').trim()
      
      if (!categoryValue) {
        alert('Vui lòng chọn loại sản phẩm!')
        setIsSubmitting(false)
        return
      }
      
      console.log('🚀 Bắt đầu thêm sản phẩm...', {
        category: categoryValue,
        categoryLength: categoryValue.length,
        categoryCharCodes: categoryValue.split('').map(c => `${c}(${c.charCodeAt(0)})`).join(' '),
        name: formData.name,
        timestamp: new Date().toISOString()
      })

      const productData = {
        name: formData.name.trim(),
        price: parseFloat(formData.price),
        discount: parseFloat(formData.discount),
        quantity: parseInt(formData.quantity),
        category: categoryValue, // Đảm bảo category đã được trim
        image: formData.imagePreview, // Lưu URL base64 hoặc upload lên server
        createdAt: new Date().toISOString() // Thêm timestamp
      }
      
      console.log('📦 Dữ liệu sản phẩm:', {
        category: productData.category,
        categoryType: typeof productData.category,
        categoryExact: JSON.stringify(productData.category),
        nameLength: productData.name.length,
        imageSize: productData.image ? (productData.image.length / 1024 / 1024).toFixed(2) + ' MB' : '0 MB',
        price: productData.price,
        discount: productData.discount,
        quantity: productData.quantity
      })

      // Gọi API để thêm sản phẩm
      console.log('⏳ Đang gửi request đến API...')
      const apiStartTime = Date.now()
      
      const result = await productService.addProduct(productData)
      
      const apiEndTime = Date.now()
      const apiDuration = apiEndTime - apiStartTime
      console.log(`✅ API response nhận được sau ${apiDuration}ms:`, result)

      const endTime = Date.now()
      const totalDuration = endTime - startTime
      console.log(`⏱️ Tổng thời gian: ${totalDuration}ms cho category: ${productData.category}`)
      
      // Thành công: hiển thị thông báo và quay về trang chủ
      // Reset form trước khi navigate để tránh delay
      setFormData({
        name: '',
        price: '',
        discount: 0,
        quantity: '',
        category: '',
        image: null,
        imagePreview: ''
      })
      
      alert('Thêm sản phẩm thành công!')
      navigate('/')
      
    } catch (error) {
      console.error('❌ Lỗi khi thêm sản phẩm:', error)
      console.error('Chi tiết lỗi:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        category: formData.category
      })
      alert('Có lỗi xảy ra khi thêm sản phẩm. Vui lòng thử lại!')
    } finally {
      setIsSubmitting(false)
    }
  }

  /**
   * Hàm format số tiền theo định dạng Việt Nam
   */
  const formatPrice = (price) => {
    if (!price) return ''
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price)
  }

  return (
    <div className="add-product-page">
      <div className="container">
        <h1 className="page-title">Thêm sản phẩm mới</h1>
        
        <form onSubmit={handleSubmit} className="add-product-form">
          <div className="form-content">
            {/* Phần ảnh - góc trái to */}
            <div className="image-section">
              <label className="image-label">
                Ảnh sản phẩm
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="image-input"
                />
                <div className="image-preview-wrapper">
                  {formData.imagePreview ? (
                    <img 
                      src={formData.imagePreview} 
                      alt="Preview" 
                      className="image-preview"
                    />
                  ) : (
                    <div className="image-placeholder">
                      <span>📷</span>
                      <p>Click để chọn ảnh</p>
                    </div>
                  )}
                </div>
                {errors.image && (
                  <span className="error-message">{errors.image}</span>
                )}
              </label>
            </div>

            {/* Phần thông tin sản phẩm - bên phải */}
            <div className="info-section">
              {/* Tên sản phẩm */}
              <div className="form-group">
                <label htmlFor="name">Tên sản phẩm *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Nhập tên sản phẩm"
                  className={errors.name ? 'input-error' : ''}
                />
                {errors.name && (
                  <span className="error-message">{errors.name}</span>
                )}
              </div>

              {/* Giá sản phẩm */}
              <div className="form-group">
                <label htmlFor="price">Giá sản phẩm (VND) *</label>
                <input
                  type="text"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  onKeyPress={handleNumericKeyPress}
                  placeholder="Nhập giá sản phẩm (chỉ số dương)"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  className={errors.price ? 'input-error' : ''}
                />
                {errors.price && (
                  <span className="error-message">{errors.price}</span>
                )}
                {formData.price && !errors.price && (
                  <span className="price-display">
                    {formatPrice(parseFloat(formData.price))}
                  </span>
                )}
              </div>

              {/* Discount */}
              <div className="form-group">
                <label htmlFor="discount">
                  Giảm giá (%) * (Tối đa 49%)
                </label>
                <input
                  type="text"
                  id="discount"
                  name="discount"
                  value={formData.discount}
                  onChange={handleInputChange}
                  onKeyPress={handleNumericKeyPress}
                  placeholder="Nhập phần trăm giảm giá (chỉ số dương)"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  className={errors.discount ? 'input-error' : ''}
                />
                {errors.discount && (
                  <span className="error-message">{errors.discount}</span>
                )}
                {formData.price && formData.discount && !errors.price && !errors.discount && (
                  <div className="price-calculation">
                    <p>Giá gốc: {formatPrice(parseFloat(formData.price))}</p>
                    <p className="discounted-price">
                      Giá sau giảm: {formatPrice(
                        parseFloat(formData.price) * (1 - parseFloat(formData.discount) / 100)
                      )}
                    </p>
                  </div>
                )}
              </div>

              {/* Loại sản phẩm (Category) */}
              <div className="form-group">
                <label htmlFor="category">Loại sản phẩm *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className={errors.category ? 'input-error' : ''}
                >
                  <option value="">-- Chọn loại sản phẩm --</option>
                  {/* Hiển thị danh sách categories, nếu rỗng thì dùng danh mục mặc định */}
                  {(categories.length > 0 ? categories : [
                    { id: 1, name: 'Quần áo', icon: '👕' },
                    { id: 2, name: 'Đồ điện tử', icon: '📱' },
                    { id: 3, name: 'Đồ gia dụng', icon: '🏠' },
                    { id: 4, name: 'Thực phẩm', icon: '🍔' },
                    { id: 5, name: 'Mỹ phẩm', icon: '💄' }
                  ]).map((category) => {
                    // Đảm bảo category.name không có khoảng trắng thừa
                    const categoryName = (category.name || '').trim()
                    return (
                      <option key={category.id || categoryName} value={categoryName}>
                        {category.icon ? `${category.icon} ${categoryName}` : categoryName}
                      </option>
                    )
                  })}
                </select>
                {errors.category && (
                  <span className="error-message">{errors.category}</span>
                )}
                {categories.length === 0 && (
                  <span className="info-message">
                    Đang tải danh mục... (Sử dụng danh mục mặc định)
                  </span>
                )}
              </div>

              {/* Số lượng */}
              <div className="form-group">
                <label htmlFor="quantity">Số lượng *</label>
                <input
                  type="text"
                  id="quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  onKeyPress={handleNumericKeyPress}
                  placeholder="Nhập số lượng (chỉ số dương)"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  className={errors.quantity ? 'input-error' : ''}
                />
                {errors.quantity && (
                  <span className="error-message">{errors.quantity}</span>
                )}
              </div>

              {/* Nút submit */}
              <div className="form-actions">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="btn btn-secondary"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Đang thêm...' : 'Thêm sản phẩm'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddProduct

