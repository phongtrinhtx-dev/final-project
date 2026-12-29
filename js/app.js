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
const budgetInput = document.getElementById("budget");
// Giai đoạn 4
const filterTypeSelect = document.getElementById("filter-type");
const filterMonthInput = document.getElementById("filter-month");
const sortSelect = document.getElementById("sort");
const searchInput = document.getElementById("search");
const clearFilterButton = document.getElementById("btn-clear-filter");
const listElement = document.getElementById("list");
// Giai đoạn 5
const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");
const BAR_WIDTH = 60;
const BAR_GAP = 20;
const CHART_LEFT = 30;
const CHART_BOTTOM = 230;     // toạ độ y của trục ngang
const MAX_BAR_HEIGHT = 180;   // cột cao nhất = 180 px
// Tự luyện 01
// 1. Khai báo DOM elements (đặt ở đầu file cùng các biến DOM khác)
const deleteIdInput = document.querySelector('#delete-id');
const deleteBtn = document.querySelector('#btn-delete');
const messageEl = document.querySelector('#message');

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

    // --- Giai đoạn 5: chi tiêu theo tháng ---
    const monthKey = filterMonthInput.value;
    const totals = wallet.getExpenseByCategory(monthKey);
    let monthExpense = 0;
    let topIndex = 0;
    for (let i = 0; i < totals.length; i++) {
        monthExpense += totals[i];
        if (totals[i] > totals[topIndex]) {
            topIndex = i;
        }
    }
    text += "\n\nChi tiêu " + (monthKey === "" ? "mọi tháng" : "tháng " + monthKey) + ": " + formatMoney(monthExpense);
    if (monthExpense > 0) {
        text += "\nNhiều nhất: " + CATEGORIES[topIndex] + " (" +
            Math.round(totals[topIndex] / monthExpense * 100) + "%)";
    }
    // --- hết phần giai đoạn 5 ---

    // --- Tự luyện 3: ngân sách tháng ---
    const rawBudget = budgetInput.value.trim();
    const budget = rawBudget === "" ? NaN : Number(rawBudget);
    if (Number.isInteger(budget) && budget > 0) {
        if (monthKey === "") {
            text += "\n\nChọn một tháng ở phần Danh sách để theo dõi ngân sách.";
        } else {
            text += "\n\n" + getBudgetStatus(monthExpense, budget);
        }
    }
    // --- hết phần tự luyện 3 ---

    summaryElement.textContent = text;
}

// Tự luyện 01: Hàm xử lý sự kiện xoá
function handleDeleteTransaction() {
    const rawValue = deleteIdInput.value.trim();
    const id = Number(rawValue);

    // ===== 3. HIỂN THỊ =====
    function renderSummary() {
        let text = "Chủ ví: " + wallet.owner + " – " + wallet.getCount() + " giao dịch\n";
        text += "Tổng thu:  " + formatMoney(wallet.getTotalIncome()) + "\n";
        text += "Tổng chi:  " + formatMoney(wallet.getTotalExpense()) + "\n";
        text += "Số dư:     " + formatMoney(wallet.getBalance());

        // --- Giai đoạn 5: chi tiêu theo tháng ---
        const monthKey = filterMonthInput.value;
        const totals = wallet.getExpenseByCategory(monthKey);
        let monthExpense = 0;
        let topIndex = 0;
        for (let i = 0; i < totals.length; i++) {
            monthExpense += totals[i];
            if (totals[i] > totals[topIndex]) {
                topIndex = i;
            }
        }
        text += "\n\nChi tiêu " + (monthKey === "" ? "mọi tháng" : "tháng " + monthKey) + ": " + formatMoney(monthExpense);
        if (monthExpense > 0) {
            text += "\nNhiều nhất: " + CATEGORIES[topIndex] + " (" +
                Math.round(totals[topIndex] / monthExpense * 100) + "%)";
        }
        // --- hết phần giai đoạn 5 ---

        summaryElement.textContent = text;
    }
    //Tự luyện 01
    // Kiểm tra trống, không phải số, không phải số nguyên, hoặc <= 0
    if (rawValue === '' || !Number.isInteger(id) || id <= 0) {
        messageEl.textContent = 'Mã giao dịch phải là số nguyên dương.';
        return;
    }

    const removed = wallet.removeTransaction(id);
    if (removed) {
        messageEl.textContent = `Đã xoá giao dịch #${id}.`;
        deleteIdInput.value = '';
        renderAll(); // Cập nhật lại danh sách, tổng quan và biểu đồ
    } else {
        messageEl.textContent = `Không tìm thấy giao dịch #${id}.`;
    }
}
// Giai đoạn 4: sắp xếp ngay trên mảng được truyền vào (mảng này là bản sao)
function sortTransactions(list, mode) {
    switch (mode) {
        case "oldest":
            list.sort(function (a, b) {
                return a.date.localeCompare(b.date) || a.id - b.id;
            });
            break;
        case "amount-desc":
            list.sort(function (a, b) {
                return b.amount - a.amount;
            });
            break;
        case "amount-asc":
            list.sort(function (a, b) {
                return a.amount - b.amount;
            });
            break;
        default:   // "newest"
            list.sort(function (a, b) {
                return b.date.localeCompare(a.date) || b.id - a.id;
            });
    }
}

// Giai đoạn 4
function renderList() {
    const filtered = filterTransactions(
        wallet.getTransactions(),
        filterTypeSelect.value,
        filterMonthInput.value,
        searchInput.value
    );
    sortTransactions(filtered, sortSelect.value);

    if (filtered.length === 0) {
        listElement.textContent = "Không có giao dịch nào phù hợp.";
        return;
    }
    let text = "";
    let incomeTotal = 0;
    let expenseTotal = 0;
    for (const transaction of filtered) {
        text += transaction.toText() + "\n";
        if (transaction.isExpense()) {
            expenseTotal += transaction.amount;
        } else {
            incomeTotal += transaction.amount;
        }
    }
    text += "\n" + filtered.length + " giao dịch – thu " + formatMoney(incomeTotal) +
        " – chi " + formatMoney(expenseTotal);
    listElement.textContent = text;
}
// Giai đoạn 5
function drawChart() {
    const totals = wallet.getExpenseByCategory(filterMonthInput.value);

    // Chỉ vẽ các danh mục có chi tiêu
    const labels = [];
    const values = [];
    let maxValue = 0;
    for (let i = 0; i < CATEGORIES.length; i++) {
        if (totals[i] > 0) {
            labels.push(CATEGORIES[i]);
            values.push(totals[i]);
            maxValue = Math.max(maxValue, totals[i]);
        }
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#000000";
    ctx.font = "12px Arial";
    if (values.length === 0) {
        ctx.fillText("Chưa có khoản chi nào.", CHART_LEFT, CHART_BOTTOM / 2);
        return;
    }
    ctx.fillRect(0, CHART_BOTTOM, canvas.width, 1);   // trục ngang

    for (let i = 0; i < values.length; i++) {
        const x = CHART_LEFT + i * (BAR_WIDTH + BAR_GAP);
        const height = Math.round(values[i] / maxValue * MAX_BAR_HEIGHT);
        ctx.fillStyle = values[i] === maxValue ? "#F26B2A" : "#2B2A84";
        ctx.fillRect(x, CHART_BOTTOM - height, BAR_WIDTH, height);
        ctx.fillStyle = "#000000";
        ctx.fillText(Math.round(values[i] / 1000) + "k", x + 4, CHART_BOTTOM - height - 5);
        ctx.fillText(labels[i], x, CHART_BOTTOM + 18);
    }
}
function renderAll() {
    renderList();      // giai đoạn 4
    renderSummary();
    drawChart();       // giai đoạn 5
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
// Giai đoạn 4
filterTypeSelect.addEventListener("change", renderAll);
filterMonthInput.addEventListener("change", renderAll);
searchInput.addEventListener("input", renderAll);
sortSelect.addEventListener("change", renderAll);
clearFilterButton.addEventListener("click", function () {
    filterTypeSelect.value = "all";
    filterMonthInput.value = "";
    searchInput.value = "";
    sortSelect.value = "newest";
    renderAll();
});
// Tự luyện 01: gắn sự kiện xoá giao dịch
deleteBtn.addEventListener('click', handleDeleteTransaction);
// Tự luyện 3: cập nhật nhận xét ngân sách ngay khi gõ
budgetInput.addEventListener("input", renderAll);
// ===== 5. KHỞI ĐỘNG =====
loadSampleData();
renderAll();
