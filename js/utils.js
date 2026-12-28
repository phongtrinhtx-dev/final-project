// utils.js – hằng số và các hàm tiện ích dùng chung
const CATEGORIES = ["Ăn uống", "Đi lại", "Học tập", "Giải trí", "Mua sắm", "Thu nhập", "Khác"];
const MAX_AMOUNT = 100000000;     // mỗi giao dịch tối đa 100 triệu
const MAX_TITLE_LENGTH = 50;

// 150000 → "150.000 đ"
function formatMoney(amount) {
    return amount.toLocaleString("vi-VN") + " đ";
}

// "2026-12-05" → "05/12/2026"
function formatDate(isoDate) {
    const parts = isoDate.split("-");
    return parts[2] + "/" + parts[1] + "/" + parts[0];
}

// "2026-12-05" → "2026-12" (dùng để lọc theo tháng)
function getMonthKey(isoDate) {
    const parts = isoDate.split("-");
    return parts[0] + "-" + parts[1];
}
