import React, { useState, useEffect, useRef } from 'react'
import './Banner.css'

/**
 * Component Banner - Hàng 2
 * Hiển thị ảnh tự động chuyển động (carousel) và các ảnh đính kèm bên cạnh
 * Cho phép click để thay đổi ảnh bằng cách import từ máy tính
 */
function Banner() {
  // Hàm để load ảnh từ localStorage
  // localStorage: API của browser để lưu trữ dữ liệu ở phía client
  const loadImagesFromStorage = () => {
    try {
      // Lấy ảnh banner từ localStorage
      const savedBannerImages = localStorage.getItem('bannerImages')
      // Lấy ảnh side từ localStorage
      const savedSideImages = localStorage.getItem('sideImages')
      
      // Nếu có ảnh đã lưu, sử dụng ảnh đó
      // Ngược lại, sử dụng ảnh mặc định
      const defaultBannerImages = [
        'https://via.placeholder.com/800x300/ee4d2d/ffffff?text=Banner+1',
        'https://via.placeholder.com/800x300/ff6b6b/ffffff?text=Banner+2',
        'https://via.placeholder.com/800x300/4ecdc4/ffffff?text=Banner+3'
      ]
      
      const defaultSideImages = [
        'https://via.placeholder.com/200x300/95a5a6/ffffff?text=Side+1',
        'https://via.placeholder.com/200x300/3498db/ffffff?text=Side+2'
      ]
      
      return {
        bannerImages: savedBannerImages ? JSON.parse(savedBannerImages) : defaultBannerImages,
        sideImages: savedSideImages ? JSON.parse(savedSideImages) : defaultSideImages
      }
    } catch (error) {
      console.error('Lỗi khi load ảnh từ localStorage:', error)
      // Nếu có lỗi, trả về ảnh mặc định
      return {
        bannerImages: [
          'https://via.placeholder.com/800x300/ee4d2d/ffffff?text=Banner+1',
          'https://via.placeholder.com/800x300/ff6b6b/ffffff?text=Banner+2',
          'https://via.placeholder.com/800x300/4ecdc4/ffffff?text=Banner+3'
        ],
        sideImages: [
          'https://via.placeholder.com/200x300/95a5a6/ffffff?text=Side+1',
          'https://via.placeholder.com/200x300/3498db/ffffff?text=Side+2'
        ]
      }
    }
  }

  // Load ảnh từ localStorage khi component mount
  const { bannerImages: initialBannerImages, sideImages: initialSideImages } = loadImagesFromStorage()

  // State để lưu danh sách ảnh banner
  // useState trả về một mảng: [giá trị hiện tại, hàm để cập nhật giá trị]
  const [images, setImages] = useState(initialBannerImages)
  
  // State để lưu index của ảnh đang hiển thị
  const [currentIndex, setCurrentIndex] = useState(0)
  
  // State để lưu ảnh đính kèm bên cạnh
  const [sideImages, setSideImages] = useState(initialSideImages)

  // useRef: Hook để tạo một reference đến DOM element hoặc lưu giá trị không thay đổi
  // Ở đây dùng để lưu interval ID để có thể clear khi component unmount
  const intervalRef = useRef(null)

  // useEffect: Hook để thực hiện side effects (tác dụng phụ) như setInterval, fetch data
  // Tham số thứ 2 là dependency array - khi nào thì effect chạy lại
  // [] nghĩa là chỉ chạy 1 lần khi component mount (render lần đầu)
  useEffect(() => {
    // Tự động chuyển ảnh sau mỗi 3 giây
    intervalRef.current = setInterval(() => {
      // setCurrentIndex với callback function để lấy giá trị hiện tại
      setCurrentIndex((prevIndex) => {
        // Nếu đã đến ảnh cuối, quay về ảnh đầu tiên (0)
        // Ngược lại, tăng index lên 1
        return prevIndex === images.length - 1 ? 0 : prevIndex + 1
      })
    }, 3000) // 3000ms = 3 giây

    // Cleanup function: chạy khi component unmount hoặc khi dependency thay đổi
    // Quan trọng để tránh memory leak
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [images.length]) // Chạy lại nếu số lượng ảnh thay đổi

  // Hàm xử lý khi click vào ảnh banner chính để thay đổi
  const handleMainImageClick = () => {
    // Tạo input element ẩn để chọn file
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*' // Chỉ chấp nhận file ảnh
    
    // Khi người dùng chọn file
    input.onchange = (event) => {
      const file = event.target.files[0]
      if (file) {
        // FileReader: API của browser để đọc file
        const reader = new FileReader()
        
        // onload: sự kiện khi file đã được đọc xong
        reader.onload = (e) => {
          const newImageUrl = e.target.result // Lấy URL của ảnh (dạng base64)
          
          // Cập nhật ảnh tại vị trí currentIndex
          const newImages = [...images] // Tạo copy của mảng images
          newImages[currentIndex] = newImageUrl
          setImages(newImages)
          
          // Lưu vào localStorage để không bị mất khi refresh
          // JSON.stringify: Convert mảng thành chuỗi JSON để lưu vào localStorage
          try {
            localStorage.setItem('bannerImages', JSON.stringify(newImages))
            console.log('✅ Đã lưu ảnh banner vào localStorage')
          } catch (error) {
            console.error('❌ Lỗi khi lưu ảnh banner:', error)
          }
        }
        
        // readAsDataURL: đọc file và convert thành base64 string
        reader.readAsDataURL(file)
      }
    }
    
    // Trigger click để mở dialog chọn file
    input.click()
  }

  // Hàm xử lý khi click vào ảnh đính kèm bên cạnh
  const handleSideImageClick = (index) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    
    input.onchange = (event) => {
      const file = event.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const newImageUrl = e.target.result
          const newSideImages = [...sideImages]
          newSideImages[index] = newImageUrl
          setSideImages(newSideImages)
          
          // Lưu vào localStorage để không bị mất khi refresh
          try {
            localStorage.setItem('sideImages', JSON.stringify(newSideImages))
            console.log('✅ Đã lưu ảnh side vào localStorage')
          } catch (error) {
            console.error('❌ Lỗi khi lưu ảnh side:', error)
          }
        }
        reader.readAsDataURL(file)
      }
    }
    
    input.click()
  }

  // Hàm để chuyển sang ảnh trước đó
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    )
  }

  // Hàm để chuyển sang ảnh tiếp theo
  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    )
  }

  return (
    <div className="banner-section">
      <div className="banner-container">
        {/* Ảnh banner chính - tự động chuyển động với smooth transition */}
        <div className="main-banner">
          <div className="banner-slider" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {images.map((image, index) => (
              <img 
                key={index}
                src={image} 
                alt={`Banner ${index + 1}`}
                onClick={handleMainImageClick}
                className="banner-image"
              />
            ))}
          </div>
          
          {/* Nút điều hướng */}
          <button className="nav-button prev" onClick={goToPrevious}>
            ‹
          </button>
          <button className="nav-button next" onClick={goToNext}>
            ›
          </button>
          
          {/* Dots indicator - hiển thị ảnh nào đang active */}
          <div className="dots">
            {images.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>

        {/* Ảnh đính kèm bên cạnh */}
        <div className="side-images">
          {sideImages.map((image, index) => (
            <div 
              key={index} 
              className="side-image-wrapper"
              onClick={() => handleSideImageClick(index)}
            >
              <img 
                src={image} 
                alt={`Side ${index + 1}`}
                className="side-image"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Banner

