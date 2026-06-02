/**
 * 财务追踪器 - 共享数据模块
 * 所有页面共享的数据操作
 */

const STORAGE_KEY = 'finance_records';
const THEME_KEY = 'finance_theme';
const ACCOUNT_KEY = 'finance_accounts';
const BUDGET_KEY = 'finance_budgets';
const GOAL_KEY = 'finance_goals';
const RECURRING_KEY = 'finance_recurring';

const ACCOUNT_TYPES = {
    cash: { name: '现金钱包', emoji: '💵', type: 'asset' },
    bank: { name: '银行账户', emoji: '🏦', type: 'asset' },
    credit: { name: '信用卡', emoji: '💳', type: 'liability' },
    digital: { name: '数字钱包', emoji: '📱', type: 'asset' }
};

const CATEGORIES = {
    income: {
        salary: { name: '工资', emoji: '💰' },
        bonus: { name: '奖金', emoji: '🎁' },
        freelance: { name: '兼职', emoji: '💵' },
        investment: { name: '投资', emoji: '📈' },
        gift: { name: '礼物', emoji: '🎁' },
        other: { name: '其他', emoji: '💼' }
    },
    expense: {
        food: { name: '餐饮', emoji: '🍔' },
        transport: { name: '交通', emoji: '🚗' },
        entertainment: { name: '娱乐', emoji: '🎬' },
        shopping: { name: '购物', emoji: '🛒' },
        medical: { name: '医疗', emoji: '💊' },
        education: { name: '教育', emoji: '📚' },
        housing: { name: '住房', emoji: '🏠' },
        other: { name: '其他', emoji: '☂️' }
    }
};

const RECURRING_TYPES = {
    salary: { name: '月薪', emoji: '💰', type: 'income', day: 1 },
    freelance: { name: '自由职业', emoji: '💵', type: 'income', day: 15 },
    subscription: { name: '订阅服务', emoji: '📺', type: 'expense', day: 1 },
    rent: { name: '房租', emoji: '🏠', type: 'expense', day: 5 },
    loan: { name: '贷款还款', emoji: '🏦', type: 'expense', day: 20 },
    insurance: { name: '保险', emoji: '🛡️', type: 'expense', day: 10 },
    gym: { name: '健身房', emoji: '🏋️', type: 'expense', day: 1 },
    music: { name: '音乐会员', emoji: '🎵', type: 'expense', day: 15 },
    video: { name: '视频会员', emoji: '🎬', type: 'expense', day: 20 }
};

const DEFAULT_ACCOUNTS = [
    { id: 'cash', name: '现金钱包', type: 'cash', balance: 0, color: '#10b981' },
    { id: 'bank', name: '银行账户', type: 'bank', balance: 0, color: '#3b82f6' },
    { id: 'credit', name: '信用卡', type: 'credit', balance: 0, color: '#ef4444' }
];

class FinanceData {
    constructor() {
        this.transactions = [];
        this.accounts = [];
        this.budgets = [];
        this.goals = [];
        this.recurringTransactions = [];
    }

    loadAll() {
        const unifiedData = localStorage.getItem(STORAGE_KEY);
        if (unifiedData) {
            try {
                const data = JSON.parse(unifiedData);
                if (data.transactions) {
                    this.transactions = data.transactions;
                }
                if (data.accounts) {
                    this.accounts = data.accounts;
                }
                if (data.budgets) {
                    this.budgets = data.budgets;
                }
                if (data.goals) {
                    this.goals = data.goals;
                }
                if (data.recurringTransactions) {
                    this.recurringTransactions = data.recurringTransactions;
                }
            } catch (error) {
                this.loadTransactionsFallback();
                this.loadAccounts();
                this.loadBudgets();
                this.loadGoals();
                this.loadRecurring();
            }
        } else {
            this.loadTransactionsFallback();
            this.loadAccounts();
            this.loadBudgets();
            this.loadGoals();
            this.loadRecurring();
        }
        this.calculateAllAccountBalances();
    }

    loadTransactionsFallback() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            const data = stored ? JSON.parse(stored) : null;
            this.transactions = data && data.transactions ? data.transactions : [];
        } catch (error) {
            this.transactions = [];
        }
    }

    saveTransactions() {
        const unifiedData = localStorage.getItem(STORAGE_KEY);
        let data = unifiedData ? JSON.parse(unifiedData) : {};
        data.transactions = this.transactions;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    loadAccounts() {
        try {
            const stored = localStorage.getItem(ACCOUNT_KEY);
            this.accounts = stored ? JSON.parse(stored) : JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS));
            if (!stored) this.saveAccounts();
        } catch (error) {
            this.accounts = JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS));
        }
    }

    saveAccounts() {
        localStorage.setItem(ACCOUNT_KEY, JSON.stringify(this.accounts));
    }

    loadBudgets() {
        try {
            const stored = localStorage.getItem(BUDGET_KEY);
            this.budgets = stored ? JSON.parse(stored) : [];
        } catch (error) {
            this.budgets = [];
        }
    }

    saveBudgets() {
        localStorage.setItem(BUDGET_KEY, JSON.stringify(this.budgets));
    }

    loadGoals() {
        try {
            const stored = localStorage.getItem(GOAL_KEY);
            this.goals = stored ? JSON.parse(stored) : [];
        } catch (error) {
            this.goals = [];
        }
    }

    saveGoals() {
        localStorage.setItem(GOAL_KEY, JSON.stringify(this.goals));
    }

    loadRecurring() {
        try {
            const stored = localStorage.getItem(RECURRING_KEY);
            this.recurringTransactions = stored ? JSON.parse(stored) : [];
        } catch (error) {
            this.recurringTransactions = [];
        }
    }

    saveRecurring() {
        localStorage.setItem(RECURRING_KEY, JSON.stringify(this.recurringTransactions));
    }

    generateId() {
        return Date.now();
    }

    calculateAllAccountBalances() {
        this.accounts.forEach(account => {
            let balance = 0;
            this.transactions.forEach(t => {
                if (t.accountId === account.id) {
                    if (t.type === 'income') balance += parseFloat(t.amount);
                    else balance -= parseFloat(t.amount);
                }
            });
            account.balance = balance;
        });
        this.saveAccounts();
    }

    addTransaction(data) {
        const newTransaction = {
            id: this.generateId(),
            ...data,
            createdAt: new Date().toISOString()
        };
        this.transactions.unshift(newTransaction);
        this.saveTransactions();
        this.calculateAllAccountBalances();
        return newTransaction;
    }

    deleteTransaction(id) {
        this.transactions = this.transactions.filter(t => t.id !== id);
        this.saveTransactions();
        this.calculateAllAccountBalances();
    }

    addAccount(name, type) {
        const colors = ['#10b981', '#3b82f6', '#ef4444', '#f59e0b', '#8b5cf6', '#ec4899'];
        const newAccount = {
            id: 'acc_' + this.generateId(),
            name,
            type,
            balance: 0,
            color: colors[this.accounts.length % colors.length]
        };
        this.accounts.push(newAccount);
        this.saveAccounts();
        return newAccount;
    }

    deleteAccount(id) {
        this.accounts = this.accounts.filter(a => a.id !== id);
        this.saveAccounts();
    }

    addBudget(category, amount) {
        const existing = this.budgets.find(b => b.category === category);
        if (existing) {
            existing.amount = amount;
        } else {
            this.budgets.push({ category, amount });
        }
        this.saveBudgets();
    }

    deleteBudget(category) {
        this.budgets = this.budgets.filter(b => b.category !== category);
        this.saveBudgets();
    }

    addGoal(name, targetAmount, targetDate) {
        const newGoal = {
            id: this.generateId(),
            name,
            targetAmount,
            targetDate
        };
        this.goals.push(newGoal);
        this.saveGoals();
        return newGoal;
    }

    deleteGoal(id) {
        this.goals = this.goals.filter(g => g.id !== id);
        this.saveGoals();
    }

    addRecurring(name, type, amount, day, accountId) {
        const newRecurring = {
            id: this.generateId(),
            name,
            type,
            amount,
            day,
            accountId
        };
        this.recurringTransactions.push(newRecurring);
        this.saveRecurring();
        return newRecurring;
    }

    deleteRecurring(id) {
        this.recurringTransactions = this.recurringTransactions.filter(r => r.id !== id);
        this.saveRecurring();
    }

    calculateStats(data = this.transactions) {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        const monthlyData = data.filter(t => {
            const date = new Date(t.date);
            return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
        });

        const income = monthlyData
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        const expense = monthlyData
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        return { income, expense, balance: income - expense, count: data.length };
    }

    getTotalBalance() {
        return this.accounts.reduce((sum, acc) => {
            const type = ACCOUNT_TYPES[acc.type];
            if (type.type === 'liability') return sum - acc.balance;
            return sum + acc.balance;
        }, 0);
    }

    formatCurrency(amount) {
        return '¥' + parseFloat(amount).toFixed(2);
    }

    formatDate(dateStr) {
        const date = new Date(dateStr);
        return `${date.getMonth() + 1}月${date.getDate()}日`;
    }

    formatFullDate(dateStr) {
        const date = new Date(dateStr);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    checkBudgetWarnings() {
        const warnings = [];
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        this.budgets.forEach(budget => {
            const spent = this.transactions
                .filter(t => {
                    const date = new Date(t.date);
                    return t.type === 'expense' &&
                           t.category === budget.category &&
                           date.getMonth() === currentMonth &&
                           date.getFullYear() === currentYear;
                })
                .reduce((sum, t) => sum + parseFloat(t.amount), 0);

            const percentage = (spent / budget.amount) * 100;
            const categoryData = CATEGORIES.expense[budget.category];

            if (percentage >= 100) {
                warnings.push({ type: 'danger', message: `${categoryData.name}预算已超支！` });
            } else if (percentage >= 90) {
                warnings.push({ type: 'warning', message: `${categoryData.name}预算即将超支(${percentage.toFixed(0)}%)` });
            }
        });

        return warnings;
    }

    exportData() {
        return {
            transactions: this.transactions,
            accounts: this.accounts,
            budgets: this.budgets,
            goals: this.goals,
            recurringTransactions: this.recurringTransactions
        };
    }

    importData(data) {
        if (data.transactions) {
            this.transactions = data.transactions;
            this.saveTransactions();
        }
        if (data.accounts) {
            this.accounts = data.accounts;
            this.saveAccounts();
        }
        if (data.budgets) {
            this.budgets = data.budgets;
            this.saveBudgets();
        }
        if (data.goals) {
            this.goals = data.goals;
            this.saveGoals();
        }
        if (data.recurringTransactions) {
            this.recurringTransactions = data.recurringTransactions;
            this.saveRecurring();
        }
        this.calculateAllAccountBalances();
    }

    clearAll() {
        this.transactions = [];
        this.saveTransactions();
        this.calculateAllAccountBalances();
        showToast('所有数据已清空', 'success');
    }
}

const finance = new FinanceData();

function showToast(message, type = 'success') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => toast.remove(), 3000);
}

function showConfirm(title, message, onOk) {
    const modal = document.getElementById('confirmModal');
    if (!modal) return;

    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    modal.classList.add('active');

    const okBtn = document.getElementById('confirmOk');
    const cancelBtn = document.getElementById('confirmCancel');

    const newOkBtn = okBtn.cloneNode(true);
    okBtn.parentNode.replaceChild(newOkBtn, okBtn);

    newOkBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        if (onOk) onOk();
    });

    document.getElementById('confirmCancel').onclick = () => {
        modal.classList.remove('active');
    };
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const toggle = document.getElementById('themeToggle');
    if (toggle) toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function initTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) {
        setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

function getCurrentMonthText() {
    const now = new Date();
    const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    return `${now.getFullYear()}年${monthNames[now.getMonth()]}`;
}
