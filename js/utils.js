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
// Trả về true nếu value có trong mảng list
function isInList(value, list) {
    for (const item of list) {
        if (item === value) {
            return true;
        }
    }
    return false;
}

// Trả về chuỗi lỗi, hoặc "" nếu dữ liệu hợp lệ
function validateTransaction(title, amount, category, date) {
    if (title === "") {
        return "Vui lòng nhập nội dung giao dịch.";
    }
    if (title.length > MAX_TITLE_LENGTH) {
        return "Nội dung tối đa " + MAX_TITLE_LENGTH + " ký tự.";
    }
    if (!Number.isInteger(amount) || amount <= 0 || amount > MAX_AMOUNT) {
        return "Số tiền phải là số nguyên từ 1 đến " + formatMoney(MAX_AMOUNT) + ".";
    }
    if (!isInList(category, CATEGORIES)) {
        return "Danh mục không hợp lệ.";
    }
    if (date === "") {
        return "Vui lòng chọn ngày.";
    }
    return "";
}

// Trả về MẢNG MỚI gồm các giao dịch khớp bộ lọc loại, tháng và từ khoá nội dung
function filterTransactions(list, type, monthKey, keyword = "") {
    const normalizedKeyword = keyword.trim().toLowerCase();
    const result = [];
    for (const transaction of list) {
        const isTypeMatched = type === "all" ||
            (type === "expense" && transaction.isExpense()) ||
            (type === "income" && !transaction.isExpense());
        const isMonthMatched = monthKey === "" || getMonthKey(transaction.date) === monthKey;
        const isKeywordMatched = normalizedKeyword === "" ||
            transaction.title.toLowerCase().includes(normalizedKeyword);
        if (isTypeMatched && isMonthMatched && isKeywordMatched) {
            result.push(transaction);
        }
    }
    return result;
}

// Trả về chuỗi nhận xét 2 dòng về tình hình chi tiêu so với ngân sách tháng
function getBudgetStatus(spent, budget) {
    const percent = Math.round(spent / budget * 100);
    const firstLine = "Ngân sách: " + formatMoney(budget) + " – đã dùng " + percent + "%";
    let secondLine;
    if (spent > budget) {
        secondLine = "CẢNH BÁO: đã vượt ngân sách " + formatMoney(spent - budget) + ".";
    } else if (spent >= budget * 0.8) {
        secondLine = "Chú ý: sắp hết ngân sách, còn " + formatMoney(budget - spent) + ".";
    } else {
        secondLine = "Trong ngân sách, còn " + formatMoney(budget - spent) + ".";
    }
    return firstLine + "\n" + secondLine;
}
// Ví tiền: quản lý danh sách giao dịch (bao gói)
class Wallet {
    #transactions = [];
    #nextId = 1;

    constructor(owner) {
        this.owner = owner;
    }

    // type: "income" hoặc "expense". Trả về giao dịch vừa tạo, hoặc null nếu loại không hợp lệ
    addTransaction(type, title, amount, category, date) {
        let transaction;
        switch (type) {
            case "income":
                transaction = new Income(this.#nextId, title, amount, category, date);
                break;
            case "expense":
                transaction = new Expense(this.#nextId, title, amount, category, date);
                break;
            default:
                return null;
        }
        this.#transactions.push(transaction);
        this.#nextId++;
        return transaction;
    }

    // Xoá giao dịch theo id. Trả về true nếu xoá thành công, false nếu không tìm thấy
    removeTransaction(id) {
        const index = this.#transactions.findIndex((tx) => tx.id === id);
        if (index === -1) {
            return false;
        }
        this.#transactions.splice(index, 1);
        return true;
    }

    getTransactions() {
        return this.#transactions.concat();
    }

    getCount() {
        return this.#transactions.length;
    }

    getBalance() {
        let balance = 0;
        for (const transaction of this.#transactions) {
            balance += transaction.getSignedAmount();     // đa hình
        }
        return balance;
    }

    getTotalIncome() {
        let total = 0;
        for (const transaction of this.#transactions) {
            if (!transaction.isExpense()) {
                total += transaction.amount;
            }
        }
        return total;
    }

    getTotalExpense() {
        let total = 0;
        for (const transaction of this.#transactions) {
            if (transaction.isExpense()) {
                total += transaction.amount;
            }
        }
        return total;
    }
    // Mảng tổng chi theo từng danh mục, cùng thứ tự với CATEGORIES
    getExpenseByCategory(monthKey) {
        const totals = [];
        for (let i = 0; i < CATEGORIES.length; i++) {
            totals.push(0);
        }
        for (const transaction of this.#transactions) {
            if (transaction.isExpense() && (monthKey === "" || getMonthKey(transaction.date) === monthKey)) {
                for (let i = 0; i < CATEGORIES.length; i++) {
                    if (CATEGORIES[i] === transaction.category) {
                        totals[i] += transaction.amount;
                    }
                }
            }
        }
        return totals;
    }
}
