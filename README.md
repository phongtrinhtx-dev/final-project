# Sổ thu chi cá nhân -Final project
Họ tên: Trịnh Phú Phong - Lớp CNTT
## Chức năng
# Giai đoạn 1: Tạo file HTML và khung Java Scrip: Tạo khung các chức năng và đường dẫn đến các file Javascrip
# Giai đoạn 2:Các lớp giao dịch
# Giai đoạn 3:Lớp Wallet và form thêm giao dịch:
 - Kiểm tra tính hợp lệ của chuỗi và dữ liệu
 - Thêm ví tiền: Quản lý danh sách giao dịch
 - Bổ sung giao diện: đọc dữ liệu, gọi các lớp và hàm, hiển thị kết quả
# Giai đoạn 4: Danh sách lọc và sắp xếp: hiển thị danh sách giao dịch trong khu “Danh sách giao dịch”, lọc theo loại và theo tháng, sắp xếp. Danh sách tự cập nhật khi đổi bộ lọc hoặc thêm giao dịch.

# Giai đoạn 5: Thực hiện các nhiệm vụ mở rộng
# Tự luyện 1: Thực hiện xóa các nhiệm vụ theo thứ tự
# Tự luyện 2: Tìm kiếm giao dịch theo từ khoá
Đã thêm ô nhập `#search` trong khu “Danh sách giao dịch” ở `index.html`, chuyển và mở rộng hàm `filterTransactions(list, type, monthKey, keyword)` sang `js/utils.js` (dùng `.trim().toLowerCase()` và `.includes()` để tìm không phân biệt hoa/thường), đồng thời đọc giá trị ô tìm kiếm, gắn sự kiện `input` gọi `renderAll()` và xoá từ khoá khi bấm **Bỏ lọc** trong `js/app.js`. Hàm `filterTransactions` được đặt ở `js/utils.js` vì là xử lý lọc dữ liệu thuần không phụ thuộc giao diện, còn việc đọc ô nhập và cập nhật màn hình đặt ở `js/app.js` để tách biệt vai trò rõ ràng.
# Tự luyện 3: Ngân sách tháng
Đã thêm ô nhập `#budget` trong khu “Tổng quan” ở `index.html`, thêm hàm `getBudgetStatus(spent, budget)` trong `js/utils.js` (tính phần trăm làm tròn và trả về chuỗi nhận xét 2 dòng theo 3 ngưỡng chi tiêu), rồi đọc giá trị ô ngân sách trong `renderSummary()` và gắn sự kiện `input` gọi `renderAll()` trong `js/app.js`. Hàm `getBudgetStatus` đặt ở `js/utils.js` vì là hàm tính toán và định dạng chuỗi thuần không dùng DOM, còn việc kiểm tra đầu vào, đọc tháng đang chọn và hiển thị kết quả thuộc về `js/app.js`.