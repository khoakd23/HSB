# SIBA Backend API

Backend API cho hệ thống quản lý nhà hàng SIBA.

## Cấu trúc dự án

```
siba-backend/
├── config/              # Cấu hình database
├── models/              # Mongoose schemas
├── controllers/         # Business logic
├── routes/              # API routes
├── middleware/          # Authentication middleware
├── server.js            # Main server file
└── package.json
```

## Các tính năng

- ✅ Quản lý admin (đăng ký, đăng nhập)
- ✅ Quản lý menu (thêm, sửa, xóa)
- ✅ Quản lý kho hàng (theo dõi tồn kho)
- ✅ Quản lý đơn hàng (tạo, cập nhật trạng thái)
- ✅ Authentication JWT

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Tạo file `.env`:
```
MONGODB_URI=mongodb://localhost:27017/siba
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

3. Chạy server:
```bash
npm run dev
```

## API Endpoints

### Admin
- `POST /api/admin/register` - Đăng ký admin
- `POST /api/admin/login` - Đăng nhập
- `GET /api/admin` - Lấy danh sách admin (yêu cầu token)

### Menu
- `GET /api/menu` - Lấy danh sách menu
- `GET /api/menu/:id` - Lấy menu theo ID
- `POST /api/menu` - Tạo menu (yêu cầu token)
- `PUT /api/menu/:id` - Cập nhật menu (yêu cầu token)
- `DELETE /api/menu/:id` - Xóa menu (yêu cầu token)

### Warehouse
- `GET /api/warehouse` - Lấy danh sách kho hàng
- `GET /api/warehouse/:id` - Lấy kho hàng theo ID
- `POST /api/warehouse` - Tạo kho hàng (yêu cầu token)
- `PUT /api/warehouse/:id` - Cập nhật kho hàng (yêu cầu token)
- `POST /api/warehouse/:id/restock` - Nhập hàng vào kho (yêu cầu token)
- `DELETE /api/warehouse/:id` - Xóa kho hàng (yêu cầu token)

### Order
- `GET /api/order` - Lấy danh sách đơn hàng
- `GET /api/order/:id` - Lấy đơn hàng theo ID
- `POST /api/order` - Tạo đơn hàng (yêu cầu token)
- `PUT /api/order/:id/status` - Cập nhật trạng thái đơn hàng (yêu cầu token)
- `PUT /api/order/:id/payment` - Cập nhật trạng thái thanh toán (yêu cầu token)
- `DELETE /api/order/:id` - Xóa đơn hàng (yêu cầu token)

## Database Models

### Admin
- username (String, unique, required)
- email (String, unique, required)
- password (String, hashed)
- role (admin | manager | staff)

### Menu
- name (String, required)
- description (String)
- category (drink | food | dessert | combo)
- price (Number, required)
- image (String)
- available (Boolean)

### Warehouse
- menuItem (Reference to Menu)
- quantity (Number)
- minQuantity (Number)
- location (String)
- lastRestockDate (Date)

### Order
- orderNumber (String, unique)
- items (Array of items with menuItem, quantity, price)
- totalAmount (Number)
- customerName (String)
- customerPhone (String)
- status (pending | confirmed | preparing | ready | completed | cancelled)
- paymentMethod (cash | card | transfer)
- paymentStatus (unpaid | paid)
- notes (String)

## Authentication

Tất cả các endpoint yêu cầu token phải gửi header:
```
Authorization: Bearer YOUR_TOKEN
```
