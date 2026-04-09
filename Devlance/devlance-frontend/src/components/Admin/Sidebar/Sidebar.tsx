import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  const navItems = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/users', label: 'Users', icon: '👥' },
    { path: '/admin/projects', label: 'Projects', icon: '💼' },
    { path: '/admin/blog', label: 'Blog Posts', icon: '📝' },
    { path: '/admin/messages', label: 'Messages', icon: '✉️' },
    { path: '/admin/chat-leads', label: 'Chat Leads', icon: '💬' },
    { path: '/admin/transactions', label: 'Transactions', icon: '💰' },
    { path: '/admin/reports', label: 'Reports', icon: '📈' },
    { path: '/admin/logs', label: 'Activity Logs', icon: '📋' },
    { path: '/admin/tickets', label: 'Support Tickets', icon: '🎫' },
    { path: '/admin/settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <aside className={`admin-sidebar ${isOpen ? 'mobile-visible' : 'mobile-hidden'}`}>
      <div className="sidebar-header">
        <h2 className="gradient-text">Admin Panel</h2>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-nav-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={onClose}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
