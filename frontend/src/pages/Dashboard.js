import React, { useState, useEffect } from 'react';
import { reportAPI, transactionAPI } from '../services/api';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [report, setReport] = useState(null);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [reportRes, transactionsRes] = await Promise.all([
        reportAPI.getOverall(),
        transactionAPI.getAll()
      ]);
      
      setReport(reportRes.data);
      setRecentTransactions(transactionsRes.data.slice(0, 5));
      setError(null);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!report) return null;

  const COLORS = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'];

  const pieData = report.spendingByCategory.map(item => ({
    name: item.category,
    value: parseFloat(item.amount)
  }));

  return (
    <div className="container">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card income">
          <h3>Total Income</h3>
          <div className="amount">${report.totalIncome.toFixed(2)}</div>
        </div>
        
        <div className="stat-card expense">
          <h3>Total Expenses</h3>
          <div className="amount">${report.totalExpenses.toFixed(2)}</div>
        </div>
        
        <div className="stat-card balance">
          <h3>Balance</h3>
          <div className="amount">${report.balance.toFixed(2)}</div>
        </div>
      </div>

      <div className="card">
        <h2>Spending by Category</h2>
        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p>No expense data available</p>
        )}
      </div>

      <div className="card">
        <h2>Recent Transactions</h2>
        {recentTransactions.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map(transaction => (
                <tr key={transaction.id}>
                  <td>{new Date(transaction.date).toLocaleDateString()}</td>
                  <td>{transaction.description}</td>
                  <td>{transaction.categoryName}</td>
                  <td className={transaction.type.toLowerCase()}>
                    {transaction.type === 'INCOME' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No transactions yet</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
