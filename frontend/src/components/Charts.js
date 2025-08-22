import React from 'react';
import { Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from 'chart.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);

const Charts = ({ expenses }) => {
  const categories = [...new Set(expenses.map(e => e.category))];
  const categoryAmounts = categories.map(cat =>
    expenses.filter(e => e.category === cat).reduce((sum, e) => sum + e.amount, 0)
  );

  const doughnutData = {
    labels: categories,
    datasets: [
      {
        data: categoryAmounts,
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
      },
    ],
  };

  const lineData = {
    labels: expenses.map(e => new Date(e.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Expense Amount',
        data: expenses.map(e => e.amount),
        fill: false,
        borderColor: '#4a90e2',
        tension: 0.2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
    },
  };

  return (
    <div className="charts-container">
      <div className="chart-card small-chart">
        <h3>Expenses by Category</h3>
        <Doughnut data={doughnutData} options={options} height={150} />
      </div>

      <div className="chart-card small-chart">
        <h3>Expenses Over Time</h3>
        <Line data={lineData} options={options} height={150} />
      </div>
    </div>
  );
};

export default Charts;
