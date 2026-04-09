import React, { useState } from 'react';
import './UserPages.css';

interface Transaction {
  id: string;
  description: string;
  amount: number;
  status: 'COMPLETED' | 'PENDING' | 'FAILED' | 'REFUNDED';
  method: string;
  date: string;
  type: 'CREDIT' | 'DEBIT';
}

const UserTransactions: React.FC = () => {
  const [transactions] = useState<Transaction[]>([
    {
      id: 'TXN-2024-001',
      description: 'Payment for E-commerce Website Development',
      amount: 2500.00,
      status: 'COMPLETED',
      method: 'Credit Card',
      date: '2024-01-28T14:30:00',
      type: 'CREDIT'
    },
    {
      id: 'TXN-2024-002',
      description: 'Platform Service Fee',
      amount: 125.00,
      status: 'COMPLETED',
      method: 'Auto Debit',
      date: '2024-01-28T14:35:00',
      type: 'DEBIT'
    },
    {
      id: 'TXN-2024-003',
      description: 'Payment for Mobile App UI/UX Design',
      amount: 1500.00,
      status: 'PENDING',
      method: 'PayPal',
      date: '2024-01-29T10:15:00',
      type: 'CREDIT'
    },
    {
      id: 'TXN-2024-004',
      description: 'Refund - Cancelled Project',
      amount: 500.00,
      status: 'REFUNDED',
      method: 'Credit Card',
      date: '2024-01-27T16:20:00',
      type: 'CREDIT'
    },
    {
      id: 'TXN-2024-005',
      description: 'Payment for Logo & Brand Identity',
      amount: 1500.00,
      status: 'COMPLETED',
      method: 'Bank Transfer',
      date: '2024-01-25T11:45:00',
      type: 'CREDIT'
    },
    {
      id: 'TXN-2024-006',
      description: 'Withdrawal to Bank Account',
      amount: 3000.00,
      status: 'COMPLETED',
      method: 'Bank Transfer',
      date: '2024-01-24T09:30:00',
      type: 'DEBIT'
    },
    {
      id: 'TXN-2024-007',
      description: 'Payment Failed - Insufficient Funds',
      amount: 800.00,
      status: 'FAILED',
      method: 'Credit Card',
      date: '2024-01-23T15:10:00',
      type: 'CREDIT'
    }
  ]);

  const getStatusBadge = (status: string) => {
    const badges: any = {
      COMPLETED: { class: 'txn-status-completed', text: 'Completed', icon: '✅' },
      PENDING: { class: 'txn-status-pending', text: 'Pending', icon: '⏳' },
      FAILED: { class: 'txn-status-failed', text: 'Failed', icon: '❌' },
      REFUNDED: { class: 'txn-status-refunded', text: 'Refunded', icon: '↩️' }
    };
    return badges[status] || badges.PENDING;
  };

  const totalBalance = transactions
    .filter(t => t.status === 'COMPLETED')
    .reduce((sum, t) => sum + (t.type === 'CREDIT' ? t.amount : -t.amount), 0);

  const totalIncome = transactions
    .filter(t => t.status === 'COMPLETED' && t.type === 'CREDIT')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.status === 'COMPLETED' && t.type === 'DEBIT')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="user-transactions">
      <div className="page-header">
        <div>
          <h1>Transactions</h1>
          <p className="subtitle">View your payment history and balance</p>
        </div>
        <button className="btn-primary">Download Report</button>
      </div>

      <div className="transaction-summary">
        <div className="summary-card balance">
          <div className="summary-icon">💰</div>
          <div className="summary-content">
            <div className="summary-label">Total Balance</div>
            <div className="summary-value">${totalBalance.toFixed(2)}</div>
          </div>
        </div>
        <div className="summary-card income">
          <div className="summary-icon">📈</div>
          <div className="summary-content">
            <div className="summary-label">Total Income</div>
            <div className="summary-value text-green">${totalIncome.toFixed(2)}</div>
          </div>
        </div>
        <div className="summary-card expense">
          <div className="summary-icon">📉</div>
          <div className="summary-content">
            <div className="summary-label">Total Expense</div>
            <div className="summary-value text-red">${totalExpense.toFixed(2)}</div>
          </div>
        </div>
        <div className="summary-card count">
          <div className="summary-icon">📊</div>
          <div className="summary-content">
            <div className="summary-label">Transactions</div>
            <div className="summary-value">{transactions.length}</div>
          </div>
        </div>
      </div>

      {transactions.length > 0 ? (
        <div className="transactions-table-container">
          <table className="transactions-table-modern">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Method</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(txn => {
                const statusBadge = getStatusBadge(txn.status);
                return (
                  <tr key={txn.id}>
                    <td className="txn-id">{txn.id}</td>
                    <td className="txn-description">{txn.description}</td>
                    <td className={`txn-amount ${txn.type === 'CREDIT' ? 'amount-credit' : 'amount-debit'}`}>
                      {txn.type === 'CREDIT' ? '+' : '-'}${txn.amount.toFixed(2)}
                    </td>
                    <td>
                      <span className={`type-badge ${txn.type === 'CREDIT' ? 'type-credit' : 'type-debit'}`}>
                        {txn.type}
                      </span>
                    </td>
                    <td className="txn-method">{txn.method}</td>
                    <td>
                      <span className={`badge ${statusBadge.class}`}>
                        <span className="badge-icon">{statusBadge.icon}</span>
                        {statusBadge.text}
                      </span>
                    </td>
                    <td className="txn-date">{new Date(txn.date).toLocaleDateString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">💳</div>
          <h3>No transactions yet</h3>
          <p>Your transaction history will appear here</p>
        </div>
      )}
    </div>
  );
};

export default UserTransactions;
