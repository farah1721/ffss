import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import UserNavbar from '../../components/User/UserNavbar/UserNavbar';
import UserSidebar from '../../components/User/UserSidebar/UserSidebar';
import './UserLayout.css';

const UserLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleToggleSidebar = () => {
    if (window.innerWidth <= 1024) {
      setSidebarOpen(!sidebarOpen);
    } else {
      setSidebarCollapsed(!sidebarCollapsed);
    }
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="user-layout">
      <div className="user-navbar-wrapper">
        <UserNavbar onToggleSidebar={handleToggleSidebar} />
      </div>

      {sidebarOpen && (
        <div className="sidebar-overlay active" onClick={handleCloseSidebar} />
      )}

      <div className="user-body">
        <div className={`user-sidebar-wrapper ${sidebarCollapsed ? 'collapsed' : ''} ${sidebarOpen ? 'mobile-open' : ''}`}>
          <UserSidebar 
            isOpen={sidebarOpen} 
            isCollapsed={sidebarCollapsed}
            onClose={handleCloseSidebar} 
          />
        </div>
        
        <div className="user-content">
          <main className="user-main">
            <Outlet />
          </main>
        </div>
      </div>

      <button 
        className="mobile-menu-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? '✕' : '☰'}
      </button>
    </div>
  );
};

export default UserLayout;
