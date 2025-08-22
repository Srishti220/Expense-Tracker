import React from 'react';
import axios from 'axios';

const ExpenseList = ({ expenses, fetchExpenses }) => {
  const handleDelete = async (id) => {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:5000/api/expenses/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchExpenses();
  };

  return (
    <div>
      <h3>Expenses</h3>
      <ul>
        {expenses.map(exp => (
          <li key={exp._id}>
            {exp.title} - ₹{exp.amount} ({exp.category})
            <button onClick={() => handleDelete(exp._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExpenseList;