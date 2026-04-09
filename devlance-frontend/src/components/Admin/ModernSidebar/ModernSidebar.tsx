import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../../styles/admin-modern-layout.css';

interface ModernSidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onClose: () => void;
}

const ModernSidebar: React.FC<ModernSidebarProps> = ({ isCollapsed, isMobileOpen, onClose }) => {
  const location = useLocation();

  const navSections = [
    {
      label: 'Main',
      items: [
        { path: '/admin', label: 'Dashboard', icon: '📊', tooltip: 'Dashboard' },
        { path: '/admin/reports', label: 'Reports', icon: '📈', tooltip: 'Reports' },
      ]
    },
    {
      label: 'Management',
      items: [
        { path: '/admin/users', label: 'Users', icon: '👥', tooltip: 'Users' },
        { path: '/admin/projects', label: 'Projects', icon: '💼', tooltip: 'Projects' },
        { path: '/admin/blog', label: 'Blog Posts', icon: '📝', tooltip: 'Blog Posts' },
      ]
    },
    {
      label: 'Communication',
      items: [
        { path: '/admin/messages', label: 'Messages', icon: '✉️', tooltip: 'Messages' },
        { path: '/admin/chat-leads', label: 'Chat Leads', icon: '💬', tooltip: 'Chat Leads' },
        { path: '/admin/tickets', label: 'Support', icon: '🎫', tooltip: 'Support Tickets' },
      ]
    },
    {
      label: 'System',
      items: [
        { path: '/admin/transactions', label: 'Transactions', icon: '💰', tooltip: 'Transactions' },
        { path: '/admin/logs', label: 'Activity Logs', icon: '📋', tooltip: 'Activity Logs' },
        { path: '/admin/settings', label: 'Settings', icon: '⚙️', tooltip: 'Settings' },
      ]
    }
  ];

  return (
    <>
      <div 
        className={`sidebar-overlay ${isMobileOpen ? 'active' : ''}`}
        onClick={onClose}
      />
      
      <aside className={`admin-sidebar-collapsible ${isCollapsed ? 'collapsed' : ''} ${isMobileOpen ? 'mobile-open' : ''}`}>
        <nav className="sidebar-nav">
          {navSections.map((section) => (
            <div key={section.label} className="sidebar-section">
              <div className="sidebar-section-label">{section.label}</div>
              {section.items.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  data-tooltip={item.tooltip}
                  className={`sidebar-nav-item ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <span className="sidebar-nav-icon">{item.icon}</span>
                  <span className="sidebar-nav-text">{item.label}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default ModernSidebar;
