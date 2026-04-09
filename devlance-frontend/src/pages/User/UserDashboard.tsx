import React, { useState, useEffect } from 'react';
import './UserPages.css';

const UserDashboard: React.FC = () => {
  const [stats] = useState({
    totalProjects: 12,
    activeProjects: 5,
    messages: 8,
    notifications: 3
  });

  const [activities] = useState([
    { id: 1, action: 'Project "E-commerce Website" marked as completed', time: '2 hours ago', icon: '✅' },
    { id: 2, action: 'New message from Admin', time: '5 hours ago', icon: '💬' },
    { id: 3, action: 'Payment received for "Mobile App Development"', time: '1 day ago', icon: '💰' },
    { id: 4, action: 'Project "Logo Design" started', time: '2 days ago', icon: '🚀' },
    { id: 5, action: 'Support ticket #1234 resolved', time: '3 days ago', icon: '🎫' }
  ]);

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, Sarah! 👋</h1>
          <p className="subtitle">Here's what's happening with your projects today</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon">📁</div>
          <div className="stat-content">
            <h3>{stats.totalProjects}</h3>
            <p>Total Projects</p>
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon">🚀</div>
          <div className="stat-content">
            <h3>{stats.activeProjects}</h3>
            <p>Active Projects</p>
          </div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon">💬</div>
          <div className="stat-content">
            <h3>{stats.messages}</h3>
            <p>Messages</p>
          </div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon">🔔</div>
          <div className="stat-content">
            <h3>{stats.notifications}</h3>
            <p>Notifications</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="activity-section">
          <div className="section-header">
            <h2>Recent Activity</h2>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="activity-list">
            {activities.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">{activity.icon}</div>
                <div className="activity-content">
                  <p className="activity-text">{activity.action}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="quick-actions-section">
          <div className="section-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="quick-actions-grid">
            <button className="action-btn" onClick={() => window.location.href = '/user/projects'}>
              <span className="action-icon">📁</span>
              <span>View Projects</span>
            </button>
            <button className="action-btn" onClick={() => window.location.href = '/user/messages'}>
              <span className="action-icon">💬</span>
              <span>Messages</span>
            </button>
            <button className="action-btn" onClick={() => window.location.href = '/user/support'}>
              <span className="action-icon">🎫</span>
              <span>Support</span>
            </button>
            <button className="action-btn" onClick={() => window.location.href = '/user/transactions'}>
              <span className="action-icon">💰</span>
              <span>Transactions</span>
            </button>
            <button className="action-btn" onClick={() => window.location.href = '/user/profile'}>
              <span className="action-icon">👤</span>
              <span>Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
