# TH03 — Ứng dụng quản lý công việc SQLite (`th03-task-sqlite`)

Ứng dụng di động quản lý công việc cá nhân ngoại tuyến sử dụng React Native và cơ sở dữ liệu cục bộ SQLite.

## Chức năng
- **Đã hoàn thành:**
  - Khởi tạo cơ sở dữ liệu cục bộ `tasks.db` với bảng `tasks(id, title, completed, created_at)`.
  - Đầy đủ CRUD (`CREATE`, `SELECT`, `INSERT`, `UPDATE`, `DELETE`) dùng tham số SQL (`?`).
  - Đánh dấu hoàn thành / chưa hoàn thành (gạch ngang và đổi màu).
  - Tìm kiếm công việc trực tiếp từ SQLite bằng `LIKE ?`.
  - Kiểm tra dữ liệu đầu vào (không chấp nhận rỗng/khoảng trắng, giới hạn tối đa 120 ký tự) và xác nhận `Alert` trước khi xóa.
  - Tự động truy vấn lại `loadTasks()` từ SQLite sau mỗi thao tác để đảm bảo đồng bộ và lưu bền vững.
- **Chưa hoàn thành:** Không có.

## Công nghệ
- React Native, Expo, JavaScript (`.js`)
- `expo-sqlite` (CSDL cục bộ trên thiết bị, hoạt động không cần Internet)

## Cách chạy
1. Cài đặt các gói phụ thuộc:
   ```bash
   npm install
   ```
2. Đảm bảo đã có thư viện SQLite phù hợp phiên bản Expo:
   ```bash
   npx expo install expo-sqlite
   ```
3. Khởi động ứng dụng:
   ```bash
   npx expo start
   ```
   *(Lưu ý: Kiểm thử tính năng lưu trữ bền vững bằng Expo Go trên điện thoại Android/iOS, không chỉ xem trên trình duyệt web.)*

## Bảng Tự kiểm thử

| STT | Nội dung kiểm thử | Kết quả |
| :---: | :--- | :---: |
| 1 | Thêm công việc mới vào SQLite | PASS |
| 2 | Sửa tiêu đề công việc | PASS |
| 3 | Đánh dấu hoàn thành / chưa hoàn thành | PASS |
| 4 | Xóa công việc có hộp thoại xác nhận | PASS |
| 5 | Tìm kiếm công việc theo từ khóa | PASS |
| 6 | Nhập rỗng hoặc vượt quá 120 ký tự (báo lỗi, không crash) | PASS |
| 7 | Thoát hẳn ứng dụng trên thiết bị rồi mở lại kiểm tra dữ liệu vẫn còn | CHƯA THỬ TRÊN THIẾT BỊ THẬT (cần chạy trên Expo Go Android/iOS) |

## Ghi chú thực hành với PLAI
Em đã hỏi PLAI về cách gọi lại `loadTasks()` ngay sau mỗi thao tác `INSERT`, `UPDATE`, `DELETE` để cập nhật giao diện trực tiếp từ SQLite thay vì chỉ sửa mảng tạm trong RAM, đồng thời áp dụng tham số `?` cho mọi truy vấn SQL.
