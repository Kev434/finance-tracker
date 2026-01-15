import React, { useState, useEffect } from 'react';
import { reportAPI } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Reports = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const response = await reportAPI.getOverall();
      setReport(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load report');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading reports...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!report) return null;

  const chartData = report.spendingByCategory.map(item => ({
    category: item.category,
    amount: parseFloat(item.amount)
  }));

  return (
    <div className="container">
      <h1>Financial Reports</h1>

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
          <h3>Net Balance</h3>
          <div className="amount">${report.balance.toFixed(2)}</div>
        </div>
      </div>

      <div className="card">
        <h2>Spending by Category</h2>
        {chartData.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                <Legend />
                <Bar dataKey="amount" fill="#e74c3c" name="Amount Spent" />
              </BarChart>
            </ResponsiveContainer>

            <div style={{ marginTop: '2rem' }}>
              <h3>Breakdown</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {report.spendingByCategory.map((item, index) => {
                    const percentage = (item.amount / report.totalExpenses) * 100;
                    return (
                      <tr key={index}>
                        <td>{item.category}</td>
                        <td className="expense">${item.amount.toFixed(2)}</td>
                        <td>{percentage.toFixed(1)}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p>No expense data available for reports</p>
        )}
      </div>

      <div className="card">
        <h2>Summary</h2>
        <div style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
          <p>
            <strong>Total Income:</strong> ${report.totalIncome.toFixed(2)}
          </p>
          <p>
            <strong>Total Expenses:</strong> ${report.totalExpenses.toFixed(2)}
          </p>
          <p>
            <strong>Savings Rate:</strong>{' '}
            {report.totalIncome > 0
              ? ((report.balance / report.totalIncome) * 100).toFixed(1)
              : 0}%
          </p>
          <p>
            <strong>Net Balance:</strong>{' '}
            <span className={report.balance >= 0 ? 'income' : 'expense'}>
              ${report.balance.toFixed(2)}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Reports;
