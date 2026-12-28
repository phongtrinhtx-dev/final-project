// models.js – các lớp của ứng dụng

// Lớp cha: một giao dịch bất kỳ
class Transaction {
    constructor(id, title, amount, category, date) {
        this.id = id;
        this.title = title;
        this.amount = amount;       // luôn là số dương
        this.category = category;
        this.date = date;           // dạng "YYYY-MM-DD"
    }

    getType() {
        return "Giao dịch";
    }

    // Số tiền có dấu: khoản thu dương, khoản chi âm
    getSignedAmount() {
        return 0;
    }

    isExpense() {
        return false;
    }

    toText() {
        return "#" + this.id + "  " + formatDate(this.date) + "  " + this.getType() + "  " +
            this.category + " – " + this.title + ": " + formatMoney(this.getSignedAmount());
    }
}

class Income extends Transaction {
    getType() {
        return "Thu";
    }

    getSignedAmount() {
        return this.amount;
    }
}

class Expense extends Transaction {
    getType() {
        return "Chi";
    }

    getSignedAmount() {
        return -this.amount;
    }

    isExpense() {
        return true;
    }
}