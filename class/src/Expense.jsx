
import React, { useEffect, useMemo, useState } from "react";
import "./Expense.css";

const categories = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Salary",
  "Education",
  "Health",
  "Entertainment",
  "Other"
];

function Expense() {
  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("advancedExpenses")) || [];
    } catch {
      return [];
    }
  });

  const [budget, setBudget] = useState(() =>
    Number(localStorage.getItem("monthlyBudget")) || 10000
  );

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "advancedExpenses",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("monthlyBudget", budget);
  }, [budget]);

  const monthlyTransactions = useMemo(() => {
    return transactions.filter(
      (item) => item.date.startsWith(selectedMonth)
    );
  }, [transactions, selectedMonth]);

  const income = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expense = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expense;

  const budgetPercentage = budget > 0
    ? Math.min((expense / budget) * 100, 100)
    : 0;

  const remainingBudget = budget - expense;

  const categoryData = categories
    .map((name) => ({
      name,
      amount: monthlyTransactions
        .filter(
          (item) =>
            item.category === name &&
            item.type === "expense"
        )
        .reduce((total, item) => total + item.amount, 0)
    }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  const filteredTransactions = monthlyTransactions
    .filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        filterType === "all" || item.type === filterType;

      const matchesCategory =
        filterCategory === "all" ||
        item.category === filterCategory;

      return matchesSearch && matchesType && matchesCategory;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      alert("Please enter valid transaction details");
      return;
    }

    const transactionData = {
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date
    };

    if (editingId !== null) {
      setTransactions((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, ...transactionData }
            : item
        )
      );
      setEditingId(null);
    } else {
      setTransactions((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...transactionData
        }
      ]);
    }

    resetForm();
  };

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
    setDate(new Date().toISOString().split("T")[0]);
    setEditingId(null);
  };

  const editTransaction = (item) => {
    setTitle(item.title);
    setAmount(String(item.amount));
    setType(item.type);
    setCategory(item.category);
    setDate(item.date);
    setEditingId(item.id);
  };

  const deleteTransaction = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      setTransactions((prev) =>
        prev.filter((item) => item.id !== id)
      );

      if (editingId === id) resetForm();
    }
  };

  const exportCSV = () => {
    if (filteredTransactions.length === 0) {
      alert("No transactions to export");
      return;
    }

    const headers = ["Title", "Amount", "Type", "Category", "Date"];

    const rows = filteredTransactions.map((item) => [
      item.title,
      item.amount,
      item.type,
      item.category,
      item.date
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const formatMoney = (value) =>
    "₹" + value.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  return (
    <div className="dashboard">

      {/* Sidebar */}

      <aside className="sidebar">
        <h2 className="logo">FinTrack<span>.</span></h2>

        <div className="sidebar-menu">
          <p className="menu-label">MENU</p>
          <div className="menu-item active">▦ Dashboard</div>
          <div className="menu-item">↕ Transactions</div>
          <div className="menu-item">◉ Analytics</div>
          <div className="menu-item">◎ Budget</div>
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">U</div>
            <div>
              <h4>My Account</h4>
              <p>Personal Finance</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}

      <main className="main-content">

        <div className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your financial overview.</p>
          </div>

          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="month-picker"
          />
        </div>

        {/* Summary Cards */}

        <div className="stats-grid">

          <div className="stat-card purple-card">
            <div className="stat-icon">₹</div>
            <p>Total Balance</p>
            <h2>{formatMoney(balance)}</h2>
            <small>Income - Expenses</small>
          </div>

          <div className="stat-card green-card">
            <div className="stat-icon">↗</div>
            <p>Total Income</p>
            <h2>{formatMoney(income)}</h2>
            <small>This month</small>
          </div>

          <div className="stat-card red-card">
            <div className="stat-icon">↘</div>
            <p>Total Expenses</p>
            <h2>{formatMoney(expense)}</h2>
            <small>This month</small>
          </div>

          <div className="stat-card blue-card">
            <div className="stat-icon">▤</div>
            <p>Total Transactions</p>
            <h2>{monthlyTransactions.length}</h2>
            <small>This month</small>
          </div>

        </div>

        {/* Budget Section */}

        <section className="panel budget-panel">
          <div className="section-heading">
            <div>
              <h2>Monthly Budget</h2>
              <p>Track your spending limit</p>
            </div>

            <input
              type="number"
              min="1"
              value={budget}
              onChange={(e) =>
                setBudget(Math.max(0, Number(e.target.value)))
              }
              className="budget-input"
              aria-label="Monthly budget"
            />
          </div>

          <div className="budget-info">
            <span>Spent: {formatMoney(expense)}</span>
            <span>Budget: {formatMoney(budget)}</span>
          </div>

          <div className="progress-track">
            <div
              className={`progress-fill ${
                budgetPercentage >= 100 ? "over-budget" : ""
              }`}
              style={{ width: `${budgetPercentage}%` }}
            />
          </div>

          <p className="remaining">
            {remainingBudget >= 0
              ? `${formatMoney(remainingBudget)} remaining`
              : `${formatMoney(Math.abs(remainingBudget))} over budget`}
          </p>
        </section>

        {/* Analytics and Form */}

        <div className="middle-grid">

          <section className="panel">
            <h2>Expense Analytics</h2>
            <p className="panel-subtitle">Category-wise breakdown</p>

            {categoryData.length === 0 ? (
              <p className="empty">No expense data available</p>
            ) : (
              <div className="category-list">
                {categoryData.map((item) => (
                  <div className="category-row" key={item.name}>
                    <div className="category-info">
                      <span>{item.name}</span>
                      <strong>{formatMoney(item.amount)}</strong>
                    </div>

                    <div className="category-track">
                      <div
                        className="category-fill"
                        style={{
                          width: `${(item.amount / expense) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="panel">
            <h2>{editingId !== null ? "Edit Transaction" : "Add Transaction"}</h2>
            <p className="panel-subtitle">Manage your money</p>

            <form className="expense-form" onSubmit={handleSubmit}>

              <label>Transaction Title</label>
              <input
                type="text"
                placeholder="e.g. Grocery Shopping"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <label>Amount (₹)</label>
              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0.01"
                step="0.01"
                required
              />

              <label>Transaction Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>

              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>

              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />

              <button className="primary-btn" type="submit">
                {editingId !== null ? "Update Transaction" : "+ Add Transaction"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel Edit
                </button>
              )}

            </form>
          </section>

        </div>

        {/* Transaction History */}

        <section className="panel transaction-panel">

          <div className="section-heading">
            <div>
              <h2>Recent Transactions</h2>
              <p>View and manage your transactions</p>
            </div>

            <button className="export-btn" onClick={exportCSV}>
              ↓ Export CSV
            </button>
          </div>

          <div className="filters">

            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>

          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty">
                      No transactions found
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((item) => (
                    <tr key={item.id}>
                      <td className="transaction-title">{item.title}</td>
                      <td>{item.category}</td>
                      <td>{item.date}</td>
                      <td>
                        <span className={`type-badge ${item.type}`}>
                          {item.type}
                        </span>
                      </td>
                      <td className={
                        item.type === "income" ? "amount-income" : "amount-expense"
                      }>
                        {item.type === "income" ? "+" : "-"}
                        {formatMoney(item.amount)}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() => editTransaction(item)}
                          >
                            Edit
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => deleteTransaction(item.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </section>

        <footer>
          © 2026 FinTrack. Personal Finance Dashboard.
        </footer>

      </main>
    </div>
  );
}

export default Expense;
