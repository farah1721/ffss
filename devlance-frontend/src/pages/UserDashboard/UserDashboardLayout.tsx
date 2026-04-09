import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import './UserDashboardLayout.css';

const UserDashboardLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/user-dashboard', icon: '🏠', label: 'Dashboard' },
    { path: '/user-dashboard/projects', icon: '📁', label: 'My Projects' },
    { path: '/user-dashboard/saved', icon: '⭐', label: 'Saved Projects' },
    { path: '/user-dashboard/progress', icon: '📊', label: 'Progress Tracking' },
    { path: '/user-dashboard/files', icon: '📎', label: 'Files' },
    { path: '/user-dashboard/messages', icon: '💬', label: 'Messages' },
    { path: '/user-dashboard/notifications', icon: '🔔', label: 'Notifications' },
    { path: '/user-dashboard/activity', icon: '🧾', label: 'Activity' },
    { path: '/user-dashboard/profile', icon: '👤', label: 'Profile' },
    { path: '/user-dashboard/settings', icon: '⚙️', label: 'Settings' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="user-dashboard-layout">
      <div className={`user-sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <h2>{!collapsed && 'DevLance'}</h2>
          <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? '→' : '←'}
          </button>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              title={collapsed ? item.label : ''}
            >
              <span className="nav-icon">{item.icon}</span>
              {!collapsed && <span className="nav-label">{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <span className="nav-icon">🚪</span>
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      <div className="user-main-content">
        <div className="user-navbar">
          <h1>User Dashboard</h1>
          <div className="navbar-actions">
            <Link to="/user-dashboard/notifications" className="notification-icon">
              🔔
            </Link>
            <Link to="/user-dashboard/profile" className="profile-icon">
              👤
            </Link>
          </div>
        </div>
        
        <div className="content-area">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default UserDashboardLayout;
