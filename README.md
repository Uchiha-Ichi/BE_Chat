# Chat Widget Backend

Đây là backend cho ứng dụng chat widget được xây dựng bằng NestJS. Dự án cung cấp các chức năng chat thời gian thực, tích hợp AI thông qua OpenAI, xác thực người dùng, và gửi email thông báo.

## Mô tả dự án

Ứng dụng backend này hỗ trợ:
- Xác thực người dùng với JWT
- Quản lý phiên chat và tin nhắn
- Chat thời gian thực qua WebSockets
- Tích hợp OpenAI để tạo phản hồi AI
- Gửi email qua SendGrid
- Cơ sở dữ liệu PostgreSQL với Sequelize ORM
- Kiến trúc hướng sự kiện

## Cài đặt

```bash
$ yarn install
```

## Thiết lập cơ sở dữ liệu

1. Đảm bảo PostgreSQL đang chạy.
2. Tạo cơ sở dữ liệu mới.
3. Chạy migrations:

```bash
$ yarn migration:up
```

## Cấu hình biến môi trường

Tạo file `.env` trong thư mục gốc với các biến sau:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
DB_NAME=your_db_name

# App
PORT=3000
NODE_ENV=development
TIMEZONE=Asia/Ho_Chi_Minh

# JWT
JWT_SECRET=your_jwt_secret

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# SendGrid
SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_FROM_EMAIL=your_email@example.com

# Sentry (tùy chọn)
SENTRY_DSN=your_sentry_dsn
```

## Chạy dự án

```bash
# development
$ yarn start:dev

# production
$ yarn start:prod
```

## API Documentation

Swagger UI có sẵn tại `/api/docs` khi server đang chạy.

## Các module chính

- **Auth**: Xác thực người dùng
- **User**: Quản lý người dùng
- **ChatSession**: Quản lý phiên chat
- **Message**: Quản lý tin nhắn
- **OpenAI**: Tích hợp OpenAI cho phản hồi AI
- **Gateway**: WebSocket cho chat thời gian thực
- **Email**: Gửi email
- **Event**: Xử lý sự kiện

## Lưu ý quan trọng

- Đảm bảo cài đặt và cấu hình PostgreSQL đúng cách.
- Thiết lập các biến môi trường cần thiết trước khi chạy.
- Trong môi trường production, tắt thông báo lỗi chi tiết trong ValidationPipe (đã cấu hình trong main.ts).
- Sử dụng migrations để cập nhật schema cơ sở dữ liệu.
- Kiểm tra kết nối WebSocket cho tính năng chat thời gian thực.
- Giám sát sử dụng API OpenAI để tránh vượt quota.

## Kiểm thử

```bash
# unit tests
$ yarn test

# e2e tests
$ yarn test:e2e

# test coverage
$ yarn test:cov
```

## Định dạng code

```bash
$ yarn lint
$ yarn format
```
