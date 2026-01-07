import axios from 'axios'

// URL của MockAPI - bạn cần tạo một API trên mockapi.io và thay thế URL này
// Ví dụ: https://64abc1234567890abcdef1234.mockapi.io
const API_URL = 'https://692bf36ec829d464006e0a4d.mockapi.io'

// Tạo instance axios với cấu hình mặc định
// Axios là thư viện giúp gửi HTTP requests (GET, POST, PUT, DELETE) đến API
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 30000 // 30 giây timeout để tránh chờ quá lâu
})

/**
 * Service để quản lý sản phẩm
 * Các hàm này sẽ giao tiếp với MockAPI để lấy, thêm, sửa, xóa sản phẩm
 */
export const productService = {
  // Lấy tất cả sản phẩm từ API
  getAllProducts: async () => {
    try {
      const response = await api.get('/products')
      return response.data
    } catch (error) {
      console.error('Lỗi khi lấy danh sách sản phẩm:', error)
      return []
    }
  },

  // Lấy sản phẩm theo ID
  getProductById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`)
      return response.data
    } catch (error) {
      console.error('Lỗi khi lấy sản phẩm:', error)
      return null
    }
  },

  // Thêm sản phẩm mới
  addProduct: async (product) => {
    try {
      const startTime = Date.now()
      console.log('📡 [API] Gửi POST request đến /products', {
        category: product.category,
        name: product.name
      })
      
      const response = await api.post('/products', product)
      
      const endTime = Date.now()
      const duration = endTime - startTime
      console.log(`📡 [API] Response nhận được sau ${duration}ms`, {
        status: response.status,
        data: response.data
      })
      
      return response.data
    } catch (error) {
      const endTime = Date.now()
      console.error(`❌ [API] Lỗi sau ${endTime - Date.now()}ms:`, {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        category: product.category
      })
      throw error
    }
  },

  // Cập nhật sản phẩm
  updateProduct: async (id, product) => {
    try {
      const response = await api.put(`/products/${id}`, product)
      return response.data
    } catch (error) {
      console.error('Lỗi khi cập nhật sản phẩm:', error)
      throw error
    }
  },

  // Xóa sản phẩm
  deleteProduct: async (id) => {
    try {
      const response = await api.delete(`/products/${id}`)
      return response.data
    } catch (error) {
      console.error('Lỗi khi xóa sản phẩm:', error)
      throw error
    }
  }
}

/**
 * Service để quản lý danh mục sản phẩm
 */
export const categoryService = {
  // Lấy tất cả danh mục
  getAllCategories: async () => {
    try {
      const response = await api.get('/categories')
      return response.data
    } catch (error) {
      console.error('Lỗi khi lấy danh mục:', error)
      // Trả về danh mục mặc định nếu API lỗi
      return [
        { id: 1, name: 'Quần áo', icon: '👕' },
        { id: 2, name: 'Đồ điện tử', icon: '📱' },
        { id: 3, name: 'Đồ gia dụng', icon: '🏠' },
        { id: 4, name: 'Mỹ phẩm', icon: '💄' }
      ]
    }
  }
}

export default api

