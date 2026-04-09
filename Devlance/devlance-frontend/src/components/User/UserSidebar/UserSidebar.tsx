import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './UserSidebar.css';

interface UserSidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
}

interface User {
  id?: number;
  username?: string;
  name?: string;
  email?: string;
  role?: string;
}

const UserSidebar: React.FC<UserSidebarProps> = ({ isOpen, isCollapsed, onClose }) => {
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);

  const navItems = [
    { path: '/user/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/user/projects', label: 'My Projects', icon: '💼' },
    { path: '/user/work', label: 'My Work', icon: '📋' },
    { path: '/user/messages', label: 'Messages', icon: '💬' },
    { path: '/user/support', label: 'Support', icon: '🎫' },
    { path: '/user/transactions', label: 'Transactions', icon: '💰' },
    { path: '/user/profile', label: 'Profile', icon: '👤' },
  ];

  const loadUser = () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  useEffect(() => {
    const handleUserChanged = () => {
      loadUser();
    };

    window.addEventListener('userChanged', handleUserChanged);
    return () => window.removeEventListener('userChanged', handleUserChanged);
  }, []);

  const userInitial = user?.name?.charAt(0).toUpperCase() || user?.username?.charAt(0).toUpperCase() || '?';

  return (
    <>
      {isOpen && (
        <div 
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}
      
      <aside className={`user-sidebar ${isCollapsed ? 'collapsed' : ''} ${isOpen ? 'mobile-visible' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <h2>User Panel</h2>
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
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{userInitial}</div>
            <div className="user-details">
              <div className="user-name">{user?.name || user?.username}</div>
              <div className="user-role">{user?.role}</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default UserSidebar;
