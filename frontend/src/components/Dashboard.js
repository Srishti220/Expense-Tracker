import React from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";
import "./Dashboard.css";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

const Dashboard = ({ expenses }) => {
  // Pie Chart Data
  const pieData = {
    labels: expenses.map((e) => e.title),
    datasets: [
      {
        label: "Expenses",
        data: expenses.map((e) => e.amount),
        backgroundColor: [
          "#ff6600",
          "#ffa500",
          "#ffb84d",
          "#ff9933",
          "#ff8533"
        ],
        borderWidth: 1,
      },
    ],
  };

  // Bar Chart Data
  const barData = {
    labels: expenses.map((e) => e.title),
    datasets: [
      {
        label: "Amount (₹)",
        data: expenses.map((e) => e.amount),
        backgroundColor: "#ff6600",
      },
    ],
  };

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      {expenses.length === 0 ? (
        <p>No expenses to display. Please add some expenses first.</p>
      ) : (
        <div className="charts-container">
          <div className="chart-card">
            <h2>Expenses Distribution</h2>
            <Pie data={pieData} />
          </div>
          <div className="chart-card">
            <h2>Expenses Trend</h2>
            <Bar data={barData} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
