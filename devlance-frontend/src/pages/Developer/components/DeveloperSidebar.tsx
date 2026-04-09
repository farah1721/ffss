import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './DeveloperSidebar.css';

interface DeveloperSidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
}

const DeveloperSidebar: React.FC<DeveloperSidebarProps> = ({ isOpen, isCollapsed, onClose }) => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const navItems = [
    { path: '/developer/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/developer/browse', label: 'Browse Projects', icon: '🔍' },
    { path: '/developer/my-work', label: 'My Work', icon: '💼' },
    { path: '/developer/applications', label: 'Applications', icon: '📝' },
    { path: '/developer/messages', label: 'Messages', icon: '💬' },
    { path: '/developer/earnings', label: 'Earnings', icon: '💰' },
    { path: '/developer/profile', label: 'Profile', icon: '👤' },
  ];

  const userInitial = user?.name?.charAt(0).toUpperCase() || user?.username?.charAt(0).toUpperCase() || 'D';

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      
      <aside className={`developer-sidebar ${isCollapsed ? 'collapsed' : ''} ${isOpen ? 'mobile-visible' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <span className="brand-icon">💻</span>
            {!isCollapsed && <h2>Developer Portal</h2>}
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={onClose}
            >
              <span className="nav-icon">{item.icon}</span>
              {!isCollapsed && <span className="nav-label">{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{userInitial}</div>
            {!isCollapsed && (
              <div className="user-details">
                <div className="user-name">{user?.name || user?.username}</div>
                <div className="user-role">Developer</div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default DeveloperSidebar;
