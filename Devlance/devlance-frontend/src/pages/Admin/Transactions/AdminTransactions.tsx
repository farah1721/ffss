import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../Admin/Admin.css';

interface Transaction {
  id: string;
  user: string;
  project: string;
  amount: number;
  status: 'Pending' | 'Completed' | 'Failed';
  paymentMethod: 'Card' | 'PayPal';
  date: string;
}

const mockTransactions: Transaction[] = [
  {
    id: "TX1001",
    user: "Sarah Johnson",
    project: "E-commerce Website",
    amount: 250,
    status: "Completed",
    paymentMethod: "Card",
    date: "2024-04-01"
  },
  {
    id: "TX1002",
    user: "Ahmad Khaled",
    project: "Mobile App UI",
    amount: 120,
    status: "Pending",
    paymentMethod: "PayPal",
    date: "2024-04-02"
  },
  {
    id: "TX1003",
    user: "Maria Garcia",
    project: "Corporate Website",
    amount: 450,
    status: "Completed",
    paymentMethod: "Card",
    date: "2024-04-03"
  },
  {
    id: "TX1004",
    user: "John Smith",
    project: "Logo Design",
    amount: 80,
    status: "Failed",
    paymentMethod: "PayPal",
    date: "2024-04-04"
  },
  {
    id: "TX1005",
    user: "Emma Wilson",
    project: "Social Media Campaign",
    amount: 300,
    status: "Completed",
    paymentMethod: "Card",
    date: "2024-04-05"
  },
  {
    id: "TX1006",
    user: "David Lee",
    project: "SEO Optimization",
    amount: 180,
    status: "Pending",
    paymentMethod: "Card",
    date: "2024-04-06"
  },
  {
    id: "TX1007",
    user: "Sophie Martin",
    project: "Content Writing",
    amount: 95,
    status: "Completed",
    paymentMethod: "PayPal",
    date: "2024-04-07"
  },
  {
    id: "TX1008",
    user: "Michael Brown",
    project: "Video Editing",
    amount: 220,
    status: "Pending",
    paymentMethod: "Card",
    date: "2024-04-08"
  },
  {
    id: "TX1009",
    user: "Lisa Anderson",
    project: "Brand Identity",
    amount: 500,
    status: "Completed",
    paymentMethod: "Card",
    date: "2024-04-09"
  },
  {
    id: "TX1010",
    user: "James Taylor",
    project: "Web Development",
    amount: 350,
    status: "Failed",
    paymentMethod: "PayPal",
    date: "2024-04-10"
  },
  {
    id: "TX1011",
    user: "Anna Rodriguez",
    project: "Mobile App Development",
    amount: 600,
    status: "Completed",
    paymentMethod: "Card",
    date: "2024-04-11"
  },
  {
    id: "TX1012",
    user: "Robert Chen",
    project: "Database Design",
    amount: 280,
    status: "Pending",
    paymentMethod: "PayPal",
    date: "2024-04-12"
  }
];

const AdminTransactions: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>(mockTransactions);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('ALL');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const navigate = useNavigate();

  const commissionRate = 0.1;

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (!token || !user) {
      navigate('/login');
      return;
    }

    const userData = JSON.parse(user);
    if (userData.role !== 'ADMIN') {
      navigate('/');
      return;
    }
  }, [navigate]);

  useEffect(() => {
    filterTransactions();
  }, [searchTerm, selectedStatus, selectedPaymentMethod, transactions]);

  const filterTransactions = () => {
    let filtered = transactions.filter(t => {
      const matchesSearch = 
        searchTerm === '' ||
        t.paymentMethod?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = selectedStatus === 'ALL' || t.status === selectedStatus;
      const matchesPayment = selectedPaymentMethod === 'ALL' || t.paymentMethod === selectedPaymentMethod;
      
      return matchesSearch && matchesStatus && matchesPayment;
    });
    
    setFilteredTransactions(filtered);
  };

  const handleStatusChange = (transaction: Transaction, newStatus: 'Completed' | 'Failed') => {
    setTransactions(prev =>
      prev.map(t =>
        t.id === transaction.id
          ? { ...t, status: newStatus }
          : t
      )
    );
    
    if (selectedTransaction && selectedTransaction.id === transaction.id) {
      setSelectedTransaction({ ...selectedTransaction, status: newStatus });
    }
  };

  const handleViewDetails = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setShowDetails(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedTransaction(null);
  };

  const getStatusBadge = (status: string) => {
    const statusMap: { [key: string]: string } = {
      'Pending': 'badge-new',
      'Completed': 'badge-read',
      'Failed': 'badge-admin'
    };
    return statusMap[status] || 'badge-new';
  };

  const calculateCommission = (amount: number) => {
    return amount * commissionRate;
  };

  const calculateFinalAmount = (amount: number) => {
    return amount - calculateCommission(amount);
  };

  const totalRevenue = transactions
    .filter(t => t.status === 'Completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const pendingPayments = transactions
    .filter(t => t.status === 'Pending')
    .reduce((sum, t) => sum + t.amount, 0);

  const failedPayments = transactions
    .filter(t => t.status === 'Failed')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div>
      <div className="admin-topbar">
        <h1>Transactions</h1>
      </div>

      {/* Statistics */}
      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="analytics-card-header">
            <div className="analytics-card-icon">💰</div>
          </div>
          <div className="analytics-card-value">${totalRevenue.toFixed(2)}</div>
          <div className="analytics-card-label">Total Revenue</div>
        </div>
        <div className="analytics-card">
          <div className="analytics-card-header">
            <div className="analytics-card-icon">⏳</div>
          </div>
          <div className="analytics-card-value">${pendingPayments.toFixed(2)}</div>
          <div className="analytics-card-label">Pending Payments</div>
        </div>
        <div className="analytics-card">
          <div className="analytics-card-header">
            <div className="analytics-card-icon">❌</div>
          </div>
          <div className="analytics-card-value">${failedPayments.toFixed(2)}</div>
          <div className="analytics-card-label">Failed Payments</div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="data-table-container">
        <div className="data-table-header">
          <h3>All Transactions</h3>
          <div style={{
            display: "flex",
            gap: "12px",
            alignItems: "center",
            flexWrap: "wrap"
          }}>
            <input
              type="text"
              placeholder="Search by payment method..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                height: "40px",
                padding: "0 12px",
                borderRadius: "8px",
                border: "1px solid #E7DADF",
                outline: "none",
                fontSize: "14px",
                width: "220px",
                backgroundColor: "#F3E9EC",
                color: "#2B0F14",
                transition: "border-color 0.3s ease"
              }}
              onFocus={(e) => e.target.style.borderColor = "#C81D3A"}
              onBlur={(e) => e.target.style.borderColor = "#E7DADF"}
            />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              style={{
                height: "40px",
                padding: "0 12px",
                borderRadius: "8px",
                border: "1px solid #E7DADF",
                outline: "none",
                fontSize: "14px",
                width: "180px",
                backgroundColor: "#F3E9EC",
                color: "#2B0F14",
                cursor: "pointer"
              }}
            >
              <option value="ALL">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Failed">Failed</option>
            </select>
            <select
              value={selectedPaymentMethod}
              onChange={(e) => setSelectedPaymentMethod(e.target.value)}
              style={{
                height: "40px",
                padding: "0 12px",
                borderRadius: "8px",
                border: "1px solid #E7DADF",
                outline: "none",
                fontSize: "14px",
                width: "180px",
                backgroundColor: "#F3E9EC",
                color: "#2B0F14",
                cursor: "pointer"
              }}
            >
              <option value="ALL">All Methods</option>
              <option value="Card">Card</option>
              <option value="PayPal">PayPal</option>
            </select>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>User</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Payment Method</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td><strong>{transaction.id}</strong></td>
                  <td>{transaction.user}</td>
                  <td><strong>${transaction.amount.toFixed(2)}</strong></td>
                  <td>
                    <span className={`badge ${getStatusBadge(transaction.status)}`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td>{transaction.paymentMethod}</td>
                  <td>{new Date(transaction.date).toLocaleDateString()}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn-icon btn-view"
                        onClick={() => handleViewDetails(transaction)}
                        title="View Details"
                      >
                        👁️
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem' }}>
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Transaction Details Modal */}
      {showDetails && selectedTransaction && (
        <div className="modal-overlay" onClick={handleCloseDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Transaction Details</h2>
              <button className="modal-close" onClick={handleCloseDetails}>
                ✕
              </button>
            </div>
            <div style={{ padding: '1rem 0' }}>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Transaction ID:</strong> {selectedTransaction.id}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>User:</strong> {selectedTransaction.user}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Project:</strong> {selectedTransaction.project}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Amount:</strong> ${selectedTransaction.amount.toFixed(2)}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Commission (10%):</strong> ${calculateCommission(selectedTransaction.amount).toFixed(2)}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Final Amount:</strong> ${calculateFinalAmount(selectedTransaction.amount).toFixed(2)}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Status:</strong>{' '}
                <span className={`badge ${getStatusBadge(selectedTransaction.status)}`}>
                  {selectedTransaction.status}
                </span>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Payment Method:</strong> {selectedTransaction.paymentMethod}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Date:</strong> {new Date(selectedTransaction.date).toLocaleDateString()}
              </div>
              
              {selectedTransaction.status === 'Pending' && (
                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      handleStatusChange(selectedTransaction, 'Completed');
                    }}
                  >
                    Mark as Completed
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      handleStatusChange(selectedTransaction, 'Failed');
                    }}
                  >
                    Mark as Failed
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTransactions;