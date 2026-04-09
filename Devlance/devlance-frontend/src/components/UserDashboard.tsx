import React from 'react';
import './UserDashboard.css';

const UserDashboard: React.FC = () => {
  return (
    <div className="user-dashboard">
      <aside className="sidebar">
        <h2 className="sidebar-title">User Panel</h2>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <span className="icon">📊</span>
            <span>Dashboard</span>
          </a>
          <a href="#" className="nav-item">
            <span className="icon">📁</span>
            <span>My Projects</span>
          </a>
          <a href="#" className="nav-item">
            <span className="icon">💬</span>
            <span>Messages</span>
          </a>
          <a href="#" className="nav-item">
            <span className="icon">🎧</span>
            <span>Support</span>
          </a>
          <a href="#" className="nav-item">
            <span className="icon">💳</span>
            <span>Transactions</span>
          </a>
          <a href="#" className="nav-item">
            <span className="icon">👤</span>
            <span>Profile</span>
          </a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="main-header">
          <h1 className="welcome-text">Welcome back, Sarah Johnson! 👋</h1>
          <p className="subtitle">Here's what's happening with your projects today.</p>
        </header>

        <section className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon">📂</div>
            <div className="stat-number">5</div>
            <div className="stat-label">Total Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-number">2</div>
            <div className="stat-label">Active Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✉️</div>
            <div className="stat-number">12</div>
            <div className="stat-label">Messages</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔔</div>
            <div className="stat-number">3</div>
            <div className="stat-label">Notifications</div>
          </div>
        </section>

        <section className="content-section">
          <div className="activity-column">
            <h3 className="section-title">Recent Activity</h3>
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-dot"></span>
                <div className="activity-content">
                  <div className="activity-title">Created project request</div>
                  <div className="activity-desc">API Integration project</div>
                  <div className="activity-time">2 hours ago</div>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-dot"></span>
                <div className="activity-content">
                  <div className="activity-title">Sent message</div>
                  <div className="activity-desc">Asked about E-commerce project status</div>
                  <div className="activity-time">5 hours ago</div>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-dot"></span>
                <div className="activity-content">
                  <div className="activity-title">Opened support ticket</div>
                  <div className="activity-desc">Ticket #101: Payment issue</div>
                  <div className="activity-time">1 day ago</div>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-dot"></span>
                <div className="activity-content">
                  <div className="activity-title">Made payment</div>
                  <div className="activity-desc">TX2002: $80 via PayPal</div>
                  <div className="activity-time">2 days ago</div>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-dot"></span>
                <div className="activity-content">
                  <div className="activity-title">Updated profile</div>
                  <div className="activity-desc">Changed email preferences</div>
                  <div className="activity-time">3 days ago</div>
                </div>
              </div>
            </div>
          </div>

          <div className="notifications-column">
            <h3 className="section-title">Notifications</h3>
            <div className="notifications-list">
              <div className="notification-card alert">
                <span className="notif-icon">📢</span>
                <div className="notif-content">
                  <div className="notif-text">Your project "E-commerce Website" was updated</div>
                  <div className="notif-time">30 minutes ago</div>
                </div>
              </div>
              <div className="notification-card alert">
                <span className="notif-icon">💬</span>
                <div className="notif-content">
                  <div className="notif-text">Admin replied to your ticket #101</div>
                  <div className="notif-time">1 hour ago</div>
                </div>
              </div>
              <div className="notification-card success">
                <span className="notif-icon">✅</span>
                <div className="notif-content">
                  <div className="notif-text">Payment TX2001 completed successfully</div>
                  <div className="notif-time">3 hours ago</div>
                </div>
              </div>
              <div className="notification-card alert">
                <span className="notif-icon">📩</span>
                <div className="notif-content">
                  <div className="notif-text">New message from admin</div>
                  <div className="notif-time">5 hours ago</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="quick-actions">
          <h3 className="section-title">Quick Actions</h3>
          <div className="action-buttons">
            <button className="action-btn">View Projects</button>
            <button className="action-btn">Send Message</button>
            <button className="action-btn">Create Ticket</button>
            <button className="action-btn">Settings</button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default UserDashboard;
