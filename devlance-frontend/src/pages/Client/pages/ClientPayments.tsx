import React, { useState, useEffect } from 'react';
import './ClientPayments.css';

interface Transaction {
  id: number;
  projectTitle: string;
  amount: number;
  status: string;
  date: string;
  developer?: string;
}

const ClientPayments: React.FC = () => {
  const [stats, setStats] = useState({
    totalSpent: 15420,
    pendingPayments: 3200
  });

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, projectTitle: 'E-commerce Website', amount: 2500, status: 'PAID', date: '2024-01-15', developer: 'John Doe' },
    { id: 2, projectTitle: 'Mobile App Development', amount: 5000, status: 'PENDING', date: '2024-01-20', developer: 'Jane Smith' },
    { id: 3, projectTitle: 'Logo Design', amount: 500, status: 'PAID', date: '2024-01-10', developer: 'Mike Johnson' },
    { id: 4, projectTitle: 'SEO Optimization', amount: 1200, status: 'PAID', date: '2024-01-05', developer: 'Sarah Williams' },
    { id: 5, projectTitle: 'WordPress Plugin', amount: 800, status: 'PENDING', date: '2024-01-22', developer: 'Tom Brown' },
  ]);

  const getStatusClass = (status: string) => {
    return status === 'PAID' ? 'status-paid' : 'status-pending';
  };

  return (
    <div className="client-payments">
      <div className="page-header">
        <h1>Payments & Transactions</h1>
        <p>Manage your financial transactions</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Spent</h3>
            <p className="stat-value">${stats.totalSpent.toLocaleString()}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending Payments</h3>
            <p className="stat-value">${stats.pendingPayments.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="transactions-section">
        <div className="section-header">
          <h2>Transaction History</h2>
        </div>

        <div className="transactions-table">
          <table>
            <thead>
              <tr>
                <th>Project</th>
                <th>Developer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>
                    <div className="project-title">{transaction.projectTitle}</div>
                  </td>
                  <td>{transaction.developer}</td>
                  <td className="amount">${transaction.amount.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(transaction.status)}`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td>{new Date(transaction.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ClientPayments;
