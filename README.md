IoT Smart Fire Alarm Dashboard
Đây là hệ thống cảnh báo cháy nổ và theo dõi môi trường theo thời gian thực. Dự án kết hợp giữa phần cứng vi điều khiển (ESP32) và nền tảng Web được xây dựng với Node.js (Express & Socket.IO) và Supabase để lưu trữ dữ liệu.

Tính năng
Giám sát thời gian thực: Theo dõi Nhiệt độ, Độ ẩm (DHT11) và nồng độ khí Gas/LPG (MQ2) qua WebSockets.

Lưu trữ lịch sử (Supabase Database): Tự động lưu lại log dữ liệu cảm biến và các mốc thời gian xảy ra cảnh báo cháy.

Hướng dẫn cài đặt và chạy dự án
1. Cài đặt dependencies cho Server/Web
Mở Terminal tại thư mục chứa code Server (nơi có file package.json) và chạy:

Bash
npm install
2. Cấu hình biến môi trường
Tạo file .env tại thư mục gốc của dự án Web (cùng cấp với server.js) và điền các thông tin kết nối từ Supabase của bạn. Hoặc copy từ file mẫu:

Bash
# macOS / Linux / Windows PowerShell
cp .env.example .env
Nội dung file .env của bạn cần có (Lấy từ Supabase Dashboard):

Code snippet
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
PORT=3000
3. Cấu hình Supabase (Quan trọng)
Để Web có thể đăng nhập và lưu lịch sử cảm biến, bạn cần thiết lập Database trên Supabase Dashboard.

 Tạo bảng lưu trữ (Schema)

Truy cập vào SQL Editor trên dashboard dự án Supabase của bạn.

Mở file supabase_schema.sql trong mã nguồn dự án này.

Copy toàn bộ nội dung và paste vào SQL Editor.

Nhấn Run để tạo các bảng (ví dụ: users, air_quality).

4. Cấu hình Phần cứng (ESP32)
Mở code ESP32 (.ino) bằng Arduino IDE.

Sửa lại thông tin mạng cục bộ của bạn:

C++
const char* ssid = "TEN_WIFI_CUA_BAN";
const char* password = "MAT_KHAU_WIFI";
const char* serverIP = "IP_MAY_TINH_CUA_BAN"; // Dùng lệnh ipconfig để lấy
Nạp code xuống mạch ESP32.

5. Chạy ứng dụng Web
Trở lại Terminal của thư mục Web, khởi động dự án:

Bash
node server.js
Mở http://localhost:3000 trên trình duyệt.

6. Tạo tài khoản truy cập
Truy cập vào trang Đăng ký (Sign up) trên giao diện web để tạo tài khoản.

Sau khi đăng nhập thành công, bạn có thể xem biểu đồ trực tiếp từ ESP32 gửi lên và xem lịch sử cảnh báo.

Cấu trúc dự án
esp32_code/: Chứa mã nguồn C++ (Arduino IDE) nạp cho mạch ESP32.

server.js: File chạy Server chính, xử lý API và WebSockets.

public/: Chứa giao diện Web (HTML, CSS, JS) hiển thị cho người dùng.

.env.example: File mẫu chứa các biến môi trường cần thiết.

supabase_schema.sql: Script tạo cấu trúc database trên Supabase.