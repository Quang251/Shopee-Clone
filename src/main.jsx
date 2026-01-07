import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Đây là điểm khởi đầu của ứng dụng React
// ReactDOM.render sẽ render component App vào thẻ div có id="root" trong file index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

