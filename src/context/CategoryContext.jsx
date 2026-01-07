import React, { createContext, useContext, useState } from 'react'

/**
 * CategoryContext: Context API của React để chia sẻ state giữa các component
 * Context giúp truyền dữ liệu từ component cha xuống component con mà không cần props drilling
 * 
 * createContext: Tạo một context mới
 * useContext: Hook để sử dụng context trong component
 */
const CategoryContext = createContext()

/**
 * CategoryProvider: Component cung cấp category state cho các component con
 * Tất cả component con của CategoryProvider đều có thể truy cập category state
 */
export function CategoryProvider({ children }) {
  // State để lưu category được chọn
  // null nghĩa là chưa chọn category nào (hiển thị tất cả sản phẩm)
  const [selectedCategory, setSelectedCategory] = useState(null)

  // value: Dữ liệu và hàm sẽ được chia sẻ cho các component con
  return (
    <CategoryContext.Provider value={{ selectedCategory, setSelectedCategory }}>
      {children}
    </CategoryContext.Provider>
  )
}

/**
 * useCategory: Custom hook để sử dụng CategoryContext
 * Giúp code ngắn gọn hơn, không cần gọi useContext(CategoryContext) mỗi lần
 */
export function useCategory() {
  const context = useContext(CategoryContext)
  
  // Kiểm tra xem component có nằm trong CategoryProvider không
  if (!context) {
    throw new Error('useCategory must be used within CategoryProvider')
  }
  
  return context
}



