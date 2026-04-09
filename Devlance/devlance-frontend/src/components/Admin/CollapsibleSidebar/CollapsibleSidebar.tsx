import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './CollapsibleSidebar.css';

interface CollapsibleSidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
}

const CollapsibleSidebar: React.FC<CollapsibleSidebarProps> = ({ isOpen, isCollapsed, onClose }) => {
  const location = useLocation();

  const navSections = [
    {
      label: 'Main',
      items: [
        { path: '/admin', label: 'Dashboard', icon: '📊' },
        { path: '/admin/reports', label: 'Reports', icon: '📈' },
      ]
    },
    {
      label: 'Management',
      items: [
        { path: '/admin/users', label: 'Users', icon: '👥' },
        { path: '/admin/projects', label: 'Projects', icon: '💼' },
        { path: '/admin/blog', label: 'Blog Posts', icon: '📝' },
      ]
    },
    {
      label: 'Communication',
      items: [
        { path: '/admin/messages', label: 'Messages', icon: '✉️' },
        { path: '/admin/chat-leads', label: 'Chat Leads', icon: '💬' },
        { path: '/admin/tickets', label: 'Support', icon: '🎫' },
      ]
    },
    {
      label: 'System',
      items: [
        { path: '/admin/transactions', label: 'Transactions', icon: '💰' },
        { path: '/admin/logs', label: 'Activity Logs', icon: '📋' },
        { path: '/admin/settings', label: 'Settings', icon: '⚙️' },
      ]
    }
  ];

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const userName = user.name || 'Admin User';
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <>
      {isOpen && (
        <div 
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}
      
      <aside className={`collapsible-sidebar ${isCollapsed ? 'collapsed' : ''} ${isOpen ? 'mobile-visible' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <h2>Admin</h2>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navSections.map((section) => (
            <div key={section.label} className="nav-section">
              <div className="nav-section-title">{section.label}</div>
              {section.items.map((item) => (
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
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{userInitial}</div>
            <div className="user-details">
              <div className="user-name">{userName}</div>
              <div className="user-role">Administrator</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default CollapsibleSidebar;
