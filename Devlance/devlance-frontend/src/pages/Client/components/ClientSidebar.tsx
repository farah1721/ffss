import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './ClientSidebar.css';

interface ClientSidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
}

const ClientSidebar: React.FC<ClientSidebarProps> = ({ isOpen, isCollapsed, onClose }) => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const navItems = [
    { path: '/client/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/client/projects', label: 'My Projects', icon: '📁' },
    { path: '/client/projects/create', label: 'Post Project', icon: '➕' },
    { path: '/client/developers', label: 'Find Developers', icon: '👥' },
    { path: '/client/messages', label: 'Messages', icon: '💬' },
    { path: '/client/payments', label: 'Payments', icon: '💳' },
    { path: '/client/profile', label: 'Profile', icon: '👤' },
  ];

  const userInitial = user?.name?.charAt(0).toUpperCase() || user?.username?.charAt(0).toUpperCase() || 'C';

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      
      <aside className={`client-sidebar ${isCollapsed ? 'collapsed' : ''} ${isOpen ? 'mobile-visible' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <span className="brand-icon">💼</span>
            {!isCollapsed && <h2>Client Portal</h2>}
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
                <div className="user-role">Client</div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default ClientSidebar;
