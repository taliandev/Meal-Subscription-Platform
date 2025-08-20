# Admin Dashboard - MealEasy

Admin Dashboard cho ứng dụng MealEasy, cung cấp giao diện quản lý toàn diện cho administrators.

## 🚀 Tính năng

### ✅ Đã hoàn thành
- **Authentication System**: Đăng nhập admin với JWT token
- **Dashboard Overview**: Thống kê tổng quan (Users, Partners, Orders, Revenue)
- **Users Management**: CRUD operations cho users
- **Partners Management**: CRUD operations cho partners, approve/reject
- **Addresses Management**: CRUD operations cho addresses
- **Responsive Design**: Giao diện responsive với Tailwind CSS

### 🚧 Đang phát triển
- **Meals Management**: Quản lý món ăn và gói ăn
- **Orders Management**: Quản lý đơn hàng
- **Payments Management**: Quản lý thanh toán

## 🛠️ Cài đặt & Sử dụng

### 1. Cài đặt dependencies
```bash
cd client
npm install
```

### 2. Cấu hình API
Tạo file `.env.local` trong thư mục `client`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Chạy frontend
```bash
npm run dev
```

### 4. Truy cập Admin Dashboard
- URL: `http://localhost:3000/admin/dashboard`
- Credentials mặc định:
  - Email: `admin@mealeasy.com`
  - Password: `admin123`

## 🔐 Authentication

### Login Flow
1. Admin truy cập `/admin/dashboard`
2. Hệ thống kiểm tra JWT token trong localStorage
3. Nếu chưa có token, hiển thị form đăng nhập
4. Sau khi đăng nhập thành công, token được lưu vào localStorage
5. Chuyển hướng vào dashboard chính

### Security Features
- JWT token validation
- Role-based access control (admin only)
- Automatic token refresh
- Secure logout với clear localStorage

## 📊 Dashboard Features

### Dashboard Overview
- **Total Users**: Số lượng users trong hệ thống
- **Total Partners**: Số lượng partners (đã duyệt + chờ duyệt)
- **Total Orders**: Số lượng đơn hàng (placeholder)
- **Total Revenue**: Tổng doanh thu (placeholder)

### Users Management
- Xem danh sách tất cả users
- Filter theo role (customer, partner, admin)
- Thêm user mới (placeholder)
- Chỉnh sửa thông tin user (placeholder)
- Xóa user (soft delete)
- Thống kê users theo role và status

### Partners Management
- Xem danh sách tất cả partners
- Filter theo status (pending, approved, suspended)
- Approve/Reject partners mới
- Chỉnh sửa thông tin partner
- Thống kê partners theo status

### Addresses Management
- Xem danh sách addresses của tất cả users
- Filter theo type (shipping, billing, business)
- Thêm address mới (placeholder)
- Chỉnh sửa address (placeholder)
- Xóa address (không cho phép xóa default)

## 🔌 API Integration

### Endpoints được sử dụng
- `POST /api/auth/login` - Đăng nhập admin
- `GET /api/admin/dashboard` - Thống kê dashboard
- `GET /api/users` - Danh sách users
- `DELETE /api/users/:id` - Xóa user
- `GET /api/partners` - Danh sách partners
- `POST /api/partners/:id/approve` - Duyệt partner
- `POST /api/partners/:id/reject` - Từ chối partner
- `GET /api/addresses` - Danh sách addresses

### Error Handling
- Hiển thị error messages từ API
- Loading states cho các operations
- Automatic refresh sau khi thực hiện actions
- Graceful error handling với user-friendly messages

## 🎨 UI/UX Features

### Design System
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Modern icon library
- **Responsive Grid**: Mobile-first responsive design
- **Color Coding**: Status-based color system
- **Interactive Elements**: Hover effects, focus states

### Navigation
- Tab-based navigation giữa các sections
- Active state indicators
- Breadcrumb navigation (planned)
- Quick actions trong header

### Data Tables
- Sortable columns (planned)
- Pagination (planned)
- Search/filter functionality (planned)
- Bulk actions (planned)
- Export functionality (planned)

## 🚀 Roadmap

### Phase 1 (Current)
- ✅ Basic CRUD operations
- ✅ Authentication system
- ✅ Dashboard overview
- ✅ Users/Partners/Addresses management

### Phase 2 (Next)
- 🔄 Meals & Menu management
- 🔄 Orders management
- 🔄 Payments management
- 🔄 Advanced filtering & search

### Phase 3 (Future)
- 📊 Advanced analytics & reports
- 📧 Email notifications
- 🔔 Real-time updates
- 📱 Mobile app integration

## 🐛 Troubleshooting

### Common Issues
1. **API Connection Error**: Kiểm tra backend server có đang chạy không
2. **Authentication Failed**: Kiểm tra credentials và JWT secret
3. **Data Not Loading**: Kiểm tra database connection và API endpoints
4. **CORS Error**: Kiểm tra CORS configuration trong backend

### Debug Mode
- Mở Developer Tools (F12)
- Kiểm tra Console và Network tabs
- Verify API responses và error messages
- Check localStorage cho JWT token

## 📝 Contributing

### Code Standards
- TypeScript cho type safety
- ESLint cho code quality
- Prettier cho code formatting
- Component-based architecture
- Proper error handling
- Responsive design principles

### File Structure
```
src/app/admin/dashboard/
├── page.tsx              # Main dashboard component
├── README.md             # This file
└── components/           # Dashboard-specific components
    └── AdminLogin/       # Login component
        ├── AdminLogin.tsx
        └── index.ts
```

## 📞 Support

Nếu gặp vấn đề hoặc cần hỗ trợ:
1. Kiểm tra logs trong console
2. Verify API endpoints và responses
3. Check database connectivity
4. Review authentication flow

---

**MealEasy Admin Dashboard** - Built with Next.js 15, React 19, TypeScript & Tailwind CSS

