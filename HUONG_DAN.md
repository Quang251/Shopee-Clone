# Hướng Dẫn Sử Dụng Dự Án Shopee Clone

## 📋 Bước 1: Cài đặt Dependencies

Mở terminal/command prompt và chạy lệnh:

```bash
npm install
```

Lệnh này sẽ cài đặt tất cả các thư viện cần thiết:
- React: Thư viện để xây dựng giao diện
- React Router: Để điều hướng giữa các trang
- Axios: Để gọi API
- Vite: Công cụ build và dev server

## 📋 Bước 2: Thiết lập MockAPI

### 2.1. Tạo tài khoản MockAPI

1. Truy cập: https://mockapi.io/
2. Đăng ký tài khoản miễn phí (có thể dùng Google/GitHub)

### 2.2. Tạo Project mới

1. Sau khi đăng nhập, click "New Project"
2. Đặt tên project (ví dụ: "Shopee Clone")
3. Click "Create"

### 2.3. Tạo Resource: products

1. Trong project vừa tạo, click "New Resource"
2. Đặt tên: `products`
3. Thêm các fields:
   - `name` (String)
   - `price` (Number)
   - `discount` (Number)
   - `quantity` (Number)
   - `image` (String)
   - `createdAt` (String)
4. Click "Create"

### 2.4. Tạo Resource: categories

1. Click "New Resource" lần nữa
2. Đặt tên: `categories`
3. Thêm các fields:
   - `name` (String)
   - `icon` (String)
4. Click "Create"

### 2.5. Lấy API URL

1. Trong project, bạn sẽ thấy API URL có dạng:
   `https://64abc1234567890abcdef1234.mockapi.io`
2. Copy URL này

### 2.6. Cập nhật API URL trong code

1. Mở file `src/services/mockApi.js`
2. Tìm dòng:
   ```javascript
   const API_URL = 'https://YOUR_MOCKAPI_ID.mockapi.io'
   ```
3. Thay `YOUR_MOCKAPI_ID` bằng ID của bạn (ví dụ: `64abc1234567890abcdef1234`)
4. Lưu file

## 📋 Bước 3: Chạy ứng dụng

```bash
npm run dev
```

Ứng dụng sẽ tự động mở tại: `http://localhost:3000`

## 🎯 Cách sử dụng các tính năng

### 1. Trang chủ

- **Header**: Click logo để về trang chủ, click giỏ hàng để xem giỏ hàng
- **Banner**: Ảnh tự động chuyển động, click vào ảnh để thay đổi
- **Danh mục**: Click vào danh mục để tìm sản phẩm (chức năng đang phát triển)
- **Sản phẩm gợi ý**: Click "Thêm vào giỏ" để thêm sản phẩm vào giỏ hàng

### 2. Thêm sản phẩm

1. Click nút "➕ Thêm sản phẩm" ở góc phải trên header
2. Điền thông tin:
   - **Tên sản phẩm**: Bắt buộc
   - **Giá**: Phải là số, không được âm
   - **Giảm giá**: Tối thiểu 50%
   - **Số lượng**: Không được âm
   - **Ảnh**: Click vào khung ảnh để chọn file từ máy tính
3. Click "Thêm sản phẩm"
4. Sản phẩm sẽ được lưu vào MockAPI

### 3. Giỏ hàng

1. Click icon giỏ hàng ở header
2. Xem danh sách sản phẩm đã thêm
3. Thay đổi số lượng bằng nút +/- hoặc nhập trực tiếp
4. Click 🗑️ để xóa sản phẩm
5. Xem tổng tiền ở bên phải

## 💡 Giải thích các khái niệm JavaScript

### useState
```javascript
const [count, setCount] = useState(0)
```
- `useState` là Hook để lưu trữ dữ liệu trong component
- `count` là giá trị hiện tại
- `setCount` là hàm để thay đổi giá trị
- `0` là giá trị khởi tạo

### useEffect
```javascript
useEffect(() => {
  // Code chạy khi component mount
}, [])
```
- `useEffect` chạy code sau khi component render
- `[]` nghĩa là chỉ chạy 1 lần khi component mount

### Array Methods

**map()**: Tạo mảng mới từ mảng cũ
```javascript
const doubled = numbers.map(n => n * 2)
```

**filter()**: Lọc các phần tử
```javascript
const evens = numbers.filter(n => n % 2 === 0)
```

**reduce()**: Tính tổng
```javascript
const sum = numbers.reduce((total, n) => total + n, 0)
```

### Async/Await
```javascript
async function fetchData() {
  try {
    const data = await api.get('/products')
    return data
  } catch (error) {
    console.error('Lỗi:', error)
  }
}
```
- `async`: Đánh dấu hàm là bất đồng bộ
- `await`: Đợi promise hoàn thành
- `try/catch`: Xử lý lỗi

### LocalStorage
```javascript
// Lưu dữ liệu
localStorage.setItem('key', JSON.stringify(data))

// Lấy dữ liệu
const data = JSON.parse(localStorage.getItem('key'))
```
- `localStorage`: Lưu trữ dữ liệu ở browser
- `JSON.stringify`: Convert object thành string
- `JSON.parse`: Convert string thành object

## 🐛 Xử lý lỗi thường gặp

### Lỗi: Cannot find module
```bash
npm install
```

### Lỗi: API không hoạt động
- Kiểm tra lại API URL trong `src/services/mockApi.js`
- Đảm bảo đã tạo đúng resource trên MockAPI

### Lỗi: Port đã được sử dụng
- Đổi port trong `vite.config.js`
- Hoặc kill process đang dùng port 3000

## 📚 Tài liệu tham khảo

- [React Documentation](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [MockAPI](https://mockapi.io/docs)
- [Axios](https://axios-http.com/docs/intro)

## 🎓 Bài tập thực hành

1. Thêm chức năng tìm kiếm sản phẩm
2. Tạo trang chi tiết sản phẩm
3. Thêm chức năng lọc sản phẩm theo danh mục
4. Thêm chức năng thanh toán
5. Thêm đánh giá sản phẩm

Chúc bạn học tập vui vẻ! 🚀

