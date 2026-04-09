import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/user/dashboard', icon: '🏠', label: 'Dashboard' },
    { path: '/user/projects', icon: '📁', label: 'My Projects' },
    { path: '/user/messages', icon: '💬', label: 'Messages' },
    { path: '/user/support', icon: '🎫', label: 'Support' },
    { path: '/user/transactions', icon: '💳', label: 'Transactions' },
    { path: '/user/profile', icon: '👤', label: 'Profile' },
  ];

  return (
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
        <Link to="/login" className="logout-btn">
          <span className="nav-icon">🚪</span>
          {!collapsed && <span>Logout</span>}
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
