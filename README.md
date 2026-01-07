# Shopee Clone - Trang Quản Lý Bán Hàng

Dự án trang web quản lý bán hàng giống Shopee được xây dựng bằng ReactJS và sử dụng MockAPI để lưu trữ dữ liệu.

## 🚀 Tính năng

### Trang chủ
- **Header (Hàng 1)**: Logo, thanh tìm kiếm sản phẩm, nút quản lý, nút thêm sản phẩm
- **Banner (Hàng 2)**: Ảnh tự động chuyển động (carousel) với khả năng upload ảnh từ máy tính
- **Danh mục (Hàng 3)**: Hiển thị các danh mục sản phẩm (Quần áo, Đồ điện tử, Đồ gia dụng, v.v.)
- **Sản phẩm gợi ý (Hàng 4)**: Hiển thị sản phẩm ngẫu nhiên từ database

### Trang thêm sản phẩm
- Form thêm sản phẩm với validation đầy đủ
- Upload ảnh sản phẩm
- Giá không được âm và không có chữ
- Discount tối thiểu 50%
- Số lượng không được âm

### Trang quản lý sản phẩm
- Hiển thị danh sách tất cả sản phẩm được nhóm theo category
- Chỉnh sửa thông tin sản phẩm
- Xóa sản phẩm
- Tìm kiếm và lọc sản phẩm

### Trang kết quả tìm kiếm
- Hiển thị kết quả tìm kiếm theo từ khóa
- Tìm kiếm theo tên sản phẩm hoặc category
- Click vào sản phẩm để xem chi tiết

## 📦 Cài đặt

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Thiết lập MockAPI

1. Truy cập [MockAPI.io](https://mockapi.io/)
2. Đăng ký tài khoản miễn phí
3. Tạo một project mới
4. Tạo 2 resources:
   - **products**: Để lưu trữ sản phẩm
   - **categories**: Để lưu trữ danh mục

#### Cấu trúc Resource: products
```json
{
  "name": "string",
  "price": "number",
  "discount": "number",
  "quantity": "number",
  "image": "string",
  "createdAt": "string"
}
```

#### Cấu trúc Resource: categories
```json
{
  "id": "number",
  "name": "string",
  "icon": "string"
}
```

5. Copy API URL của bạn (ví dụ: `https://64abc1234567890abcdef1234.mockapi.io`)
6. Mở file `src/services/mockApi.js` và thay thế `YOUR_MOCKAPI_ID` bằng ID của bạn:

```javascript
const API_URL = 'https://YOUR_MOCKAPI_ID.mockapi.io'
```

### 3. Chạy ứng dụng

```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:3000`

## 📁 Cấu trúc dự án

```
Shopee/
├── src/
│   ├── components/          # Các component tái sử dụng
│   │   ├── Header.jsx       # Header với logo, search, cart
│   │   ├── Banner.jsx       # Banner carousel với upload ảnh
│   │   ├── Categories.jsx   # Danh mục sản phẩm
│   │   └── SuggestedProducts.jsx  # Sản phẩm gợi ý
│   ├── pages/               # Các trang
│   │   ├── AddProduct.jsx   # Trang thêm sản phẩm
│   │   ├── ManageProducts.jsx # Trang quản lý sản phẩm
│   │   └── SearchResults.jsx # Trang kết quả tìm kiếm
│   ├── services/            # Services để gọi API
│   │   └── mockApi.js       # Service MockAPI
│   ├── App.jsx              # Component chính
│   ├── main.jsx             # Entry point
│   └── index.css            # CSS global
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Các khái niệm JavaScript được sử dụng

### 1. React Hooks
- **useState**: Quản lý state của component
- **useEffect**: Xử lý side effects (gọi API, setInterval, v.v.)
- **useRef**: Tạo reference đến DOM element hoặc lưu giá trị

### 2. Array Methods
- **map()**: Tạo mảng mới từ mảng cũ (render danh sách)
- **filter()**: Lọc các phần tử trong mảng
- **reduce()**: Tính tổng hoặc tích lũy giá trị
- **sort()**: Sắp xếp mảng
- **slice()**: Lấy một phần của mảng

### 3. Async/Await
- Xử lý bất đồng bộ khi gọi API
- Try/catch để xử lý lỗi

### 4. Event Handling
- onClick, onChange, onSubmit
- Event object và cách lấy giá trị từ input

### 5. LocalStorage
- Lưu trữ dữ liệu ở client-side
- JSON.stringify/parse để convert object ↔ string

### 6. FileReader API
- Đọc file từ máy tính
- Convert file thành base64 để hiển thị

## 📝 Ghi chú

- Dữ liệu sản phẩm được lưu trên MockAPI
- Ảnh banner được lưu trong localStorage của browser
- Ảnh sản phẩm được lưu dưới dạng base64 (trong production nên upload lên server)

## 🔧 Công nghệ sử dụng

- **React 18**: Thư viện UI
- **React Router**: Điều hướng giữa các trang
- **Axios**: HTTP client để gọi API
- **Vite**: Build tool nhanh
- **MockAPI**: Backend API miễn phí

## 📚 Tài liệu tham khảo

- [React Documentation](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [MockAPI Documentation](https://mockapi.io/docs)
- [Axios Documentation](https://axios-http.com/)

