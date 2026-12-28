// app.js – giao diện: đọc dữ liệu, gọi các lớp và hàm, hiển thị kết quả

// ===== 1. PHẦN TỬ GIAO DIỆN =====
const typeSelect = document.getElementById("type");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categorySelect = document.getElementById("category");
const dateInput = document.getElementById("date");
const addButton = document.getElementById("btn-add");
const messageElement = document.getElementById("message");
const summaryElement = document.getElementById("summary");

// ===== 2. DỮ LIỆU =====
const wallet = new Wallet("Sinh viên");

function loadSampleData() {
    wallet.addTransaction("income", "Lương làm thêm tháng 11", 3000000, "Thu nhập", "2026-11-30");
    wallet.addTransaction("expense", "Tiền trọ tháng 12", 1500000, "Khác", "2026-12-01");
    wallet.addTransaction("expense", "Ăn trưa", 35000, "Ăn uống", "2026-12-02");
    wallet.addTransaction("expense", "Vé xe buýt tháng", 100000, "Đi lại", "2026-12-02");
    wallet.addTransaction("expense", "Giáo trình JavaScript", 120000, "Học tập", "2026-12-05");
    wallet.addTransaction("income", "Học bổng", 2000000, "Thu nhập", "2026-12-10");
    wallet.addTransaction("expense", "Xem phim", 90000, "Giải trí", "2026-12-12");
    wallet.addTransaction("expense", "Cà phê nhóm", 45000, "Ăn uống", "2026-12-15");
    wallet.addTransaction("expense", "Áo khoác", 350000, "Mua sắm", "2026-11-20");
}

// ===== 3. HIỂN THỊ =====
function renderSummary() {
    let text = "Chủ ví: " + wallet.owner + " – " + wallet.getCount() + " giao dịch\n";
    text += "Tổng thu:  " + formatMoney(wallet.getTotalIncome()) + "\n";
    text += "Tổng chi:  " + formatMoney(wallet.getTotalExpense()) + "\n";
    text += "Số dư:     " + formatMoney(wallet.getBalance());

    // (Giai đoạn 5 thêm phần chi tiêu theo tháng vào đây)

    summaryElement.textContent = text;
}

function renderAll() {
    renderSummary();
}

// ===== 4. SỰ KIỆN =====
addButton.addEventListener("click", function () {
    const type = typeSelect.value;
    const title = titleInput.value.trim();
    const amount = amountInput.value === "" ? NaN : Number(amountInput.value);
    const category = categorySelect.value;
    const date = dateInput.value;

    const error = validateTransaction(title, amount, category, date);
    if (error !== "") {
        messageElement.textContent = error;
    } else if (type === "expense" && amount > wallet.getBalance()) {
        messageElement.textContent = "Số dư không đủ: chỉ còn " + formatMoney(wallet.getBalance()) + ".";
    } else {
        const transaction = wallet.addTransaction(type, title, amount, category, date);
        messageElement.textContent = "Đã thêm: " + transaction.toText();
        titleInput.value = "";
        amountInput.value = "";
        renderAll();
    }
});

// ===== 5. KHỞI ĐỘNG =====
loadSampleData();
renderAll();
