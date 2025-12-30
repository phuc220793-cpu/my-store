# My Store

My Store là một hệ thống web bán hàng full stack, xây dựng với React (frontend), Node.js + Express (backend) và MongoDB (database).

## Tính năng chính
- Đăng ký, đăng nhập, phân quyền người dùng (JWT, cookie)
- Quản lý sản phẩm, giỏ hàng, đặt hàng
- Popup tài khoản, popup giỏ hàng, đổi mật khẩu
- Quản lý đơn hàng, tìm kiếm sản phẩm
- Giao diện responsive, tối ưu trải nghiệm người dùng

## Cài đặt & chạy thử
### 1. Clone repository
```bash
git clone https://github.com/phuc220793-cpu/my-store.git
cd my-store
```

### 2. Cài đặt backend
```bash
cd backend
npm install
cp .env.example .env # hoặc tự tạo file .env
npm start
```

### 3. Cài đặt frontend
```bash
cd ../frontend
npm install
npm start
```

- Backend chạy tại: http://localhost:5000
- Frontend chạy tại: http://localhost:3000

## Cấu trúc thư mục
```
my-store/
	backend/      # Node.js + Express API
	frontend/     # React client
```

## Đóng góp
- Fork, tạo branch mới, gửi pull request
- Báo lỗi hoặc đề xuất tại Issues

## Tác giả
- phuc220793-cpu

## License
MIT