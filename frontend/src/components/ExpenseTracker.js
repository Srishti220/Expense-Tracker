import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./ExpenseTracker.css";

const ExpenseTracker = ({ expenses, setExpenses }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // Fetch expenses from backend on mount
  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/expenses", {
          headers: { "x-auth-token": token },
        });
        setExpenses(res.data);
      } catch (err) {
        console.log(err);
        alert("Error fetching expenses. Please login again.");
        navigate("/login");
      }
    };
    if (token) fetchExpenses();
    else navigate("/login");
  }, [setExpenses, token, navigate]);

  const handleAddExpense = async () => {
    if (!title || !amount) {
      alert("Please enter both title and amount");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:5000/api/expenses",
        { title, amount: parseFloat(amount) },
        { headers: { "x-auth-token": token } }
      );
      setExpenses([res.data, ...expenses]);
      setTitle("");
      setAmount("");
    } catch (err) {
      console.log(err);
      alert("Error adding expense");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddExpense();
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/expenses/${id}`, {
        headers: { "x-auth-token": token },
      });
      setExpenses(expenses.filter((expense) => expense._id !== id));
    } catch (err) {
      console.log(err);
      alert("Error deleting expense");
    }
  };

  const totalBalance = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="tracker-page">
      <h1>Expense Tracker</h1>

      <div className="tracker-card">
        <h2>Total Balance: ₹{totalBalance}</h2>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter Expense Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button onClick={handleAddExpense}>Add Expense</button>
        </div>

        <h3>Expenses Breakdown</h3>
        {expenses.length === 0 ? (
          <p>No expenses added yet.</p>
        ) : (
          <ul>
            {expenses.map((expense) => (
              <li key={expense._id}>
                <span>{expense.title}: ₹{expense.amount}</span>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(expense._id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}

        <button
          className="dashboard-btn"
          onClick={() => navigate("/dashboard")}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ExpenseTracker;
