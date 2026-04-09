import React, { useState, useEffect } from 'react';
import { projectService } from '../../../services/api';
import './DeveloperEarnings.css';

interface Project {
  id: number;
  title: string;
  budget: number;
  status: string;
  developerId?: number;
  clientName?: string;
  createdAt: string;
  completedAt?: string;
}

interface EarningsSummary {
  totalEarnings: number;
  monthlyEarnings: number;
  pendingEarnings: number;
  availableBalance: number;
}

interface Transaction {
  id: number;
  projectTitle: string;
  amount: number;
  status: 'PAID' | 'PENDING';
  date: string;
  clientName?: string;
}

interface ChartData {
  labels: string[];
  values: number[];
}

const DeveloperEarnings: React.FC = () => {
  const [summary, setSummary] = useState<EarningsSummary>({
    totalEarnings: 0,
    monthlyEarnings: 0,
    pendingEarnings: 0,
    availableBalance: 0
  });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [chartData, setChartData] = useState<ChartData>({ labels: [], values: [] });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'paid' | 'pending'>('all');

  useEffect(() => {
    fetchEarningsData();
  }, []);

  const fetchEarningsData = async () => {
    setLoading(true);
    try {
      const storedUser = localStorage.getItem('user');
      if (!storedUser) return;

      const currentUser = JSON.parse(storedUser);
      const response = await projectService.getAll();
      const allProjects: Project[] = response.data;

      // Filter projects for current developer
      const myProjects = allProjects.filter(
        (p) => p.developerId === currentUser.id
      );

      // Calculate earnings
      const completed = myProjects.filter((p) => p.status === 'COMPLETED');
      const ongoing = myProjects.filter((p) => p.status === 'ONGOING');

      const totalEarnings = completed.reduce((sum, p) => sum + (p.budget || 0), 0);
      const pendingEarnings = ongoing.reduce((sum, p) => sum + (p.budget || 0), 0);

      // Calculate monthly earnings (current month)
      const currentMonth = new Date().getMonth();
      const currentYear = new Date().getFullYear();
      const monthlyEarnings = completed
        .filter((p) => {
          const completedDate = p.completedAt ? new Date(p.completedAt) : new Date(p.createdAt);
          return completedDate.getMonth() === currentMonth && completedDate.getFullYear() === currentYear;
        })
        .reduce((sum, p) => sum + (p.budget || 0), 0);

      setSummary({
        totalEarnings,
        monthlyEarnings,
        pendingEarnings,
        availableBalance: totalEarnings
      });

      // Build transactions list
      const transactionsList: Transaction[] = [
        ...completed.map((p) => ({
          id: p.id,
          projectTitle: p.title,
          amount: p.budget || 0,
          status: 'PAID' as const,
          date: p.completedAt || p.createdAt,
          clientName: p.clientName
        })),
        ...ongoing.map((p) => ({
          id: p.id,
          projectTitle: p.title,
          amount: p.budget || 0,
          status: 'PENDING' as const,
          date: p.createdAt,
          clientName: p.clientName
        }))
      ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      setTransactions(transactionsList);

      // Build chart data (last 6 months)
      const chartLabels: string[] = [];
      const chartValues: number[] = [];
      
      for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const month = date.toLocaleString('default', { month: 'short' });
        const year = date.getFullYear();
        
        const monthEarnings = completed
          .filter((p) => {
            const completedDate = p.completedAt ? new Date(p.completedAt) : new Date(p.createdAt);
            return completedDate.getMonth() === date.getMonth() && 
                   completedDate.getFullYear() === date.getFullYear();
          })
          .reduce((sum, p) => sum + (p.budget || 0), 0);
        
        chartLabels.push(`${month} ${year}`);
        chartValues.push(monthEarnings);
      }

      setChartData({ labels: chartLabels, values: chartValues });
    } catch (error) {
      console.error('Error fetching earnings:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTransactions = transactions.filter((t) => {
    if (filter === 'all') return true;
    return t.status.toLowerCase() === filter;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const maxChartValue = Math.max(...chartData.values, 1);

  if (loading) {
    return (
      <div className="earnings-loading">
        <div className="spinner"></div>
        <p>Loading earnings data...</p>
      </div>
    );
  }

  return (
    <div className="developer-earnings">
      <div className="earnings-header">
        <div>
          <h1>Earnings</h1>
          <p>Track your income and transactions</p>
        </div>
        <button className="btn-withdraw">
          <span className="btn-icon">💳</span>
          Withdraw
        </button>
      </div>

      <div className="earnings-summary">
        <div className="summary-card">
          <div className="card-icon total">💰</div>
          <div className="card-content">
            <h3>{formatCurrency(summary.totalEarnings)}</h3>
            <p>Total Earnings</p>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon monthly">📅</div>
          <div className="card-content">
            <h3>{formatCurrency(summary.monthlyEarnings)}</h3>
            <p>This Month</p>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon pending">⏳</div>
          <div className="card-content">
            <h3>{formatCurrency(summary.pendingEarnings)}</h3>
            <p>Pending Earnings</p>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon available">✅</div>
          <div className="card-content">
            <h3>{formatCurrency(summary.availableBalance)}</h3>
            <p>Available Balance</p>
          </div>
        </div>
      </div>

      <div className="earnings-chart-card">
        <h2>Earnings Overview</h2>
        <p className="chart-subtitle">Last 6 months earnings trend</p>
        <div className="chart-container">
          {chartData.values.every(v => v === 0) ? (
            <div className="chart-empty">
              <p>No earnings data available for the chart</p>
            </div>
          ) : (
            <div className="bar-chart">
              {chartData.labels.map((label, index) => (
                <div key={index} className="bar-item">
                  <div className="bar-wrapper">
                    <div
                      className="bar"
                      style={{
                        height: `${(chartData.values[index] / maxChartValue) * 100}%`
                      }}
                    >
                      <span className="bar-value">
                        {chartData.values[index] > 0 ? formatCurrency(chartData.values[index]) : ''}
                      </span>
                    </div>
                  </div>
                  <span className="bar-label">{label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="transactions-card">
        <div className="transactions-header">
          <h2>Transaction History</h2>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filter === 'paid' ? 'active' : ''}`}
              onClick={() => setFilter('paid')}
            >
              Paid
            </button>
            <button
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
          </div>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className="transactions-empty">
            <div className="empty-icon">💰</div>
            <h3>No earnings yet</h3>
            <p>Complete projects to start earning</p>
          </div>
        ) : (
          <div className="transactions-list">
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="transaction-item">
                <div className="transaction-icon">
                  {transaction.status === 'PAID' ? '✅' : '⏳'}
                </div>
                <div className="transaction-details">
                  <h4>{transaction.projectTitle}</h4>
                  {transaction.clientName && (
                    <p className="transaction-client">Client: {transaction.clientName}</p>
                  )}
                  <p className="transaction-date">{formatDate(transaction.date)}</p>
                </div>
                <div className="transaction-amount">
                  <span className="amount">{formatCurrency(transaction.amount)}</span>
                  <span className={`status ${transaction.status.toLowerCase()}`}>
                    {transaction.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DeveloperEarnings;
