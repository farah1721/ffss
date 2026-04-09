import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import CollapsibleSidebar from '../../components/Admin/CollapsibleSidebar/CollapsibleSidebar';
import AdminNavbar from '../../components/Admin/AdminNavbar/AdminNavbar';
import './AdminLayout.css';

const AdminLayout: React.FC = () => {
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
    <div className="admin-layout">
      {/* Navbar - Sticky Top, Full Width */}
      <div className="admin-navbar-wrapper">
        <AdminNavbar onToggleSidebar={handleToggleSidebar} />
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {sidebarOpen && (
        <div className="sidebar-overlay active" onClick={handleCloseSidebar} />
      )}

      <div className="admin-body">
        {/* Sidebar */}
        <div className={`admin-sidebar-wrapper ${sidebarCollapsed ? 'collapsed' : ''} ${sidebarOpen ? 'mobile-open' : ''}`}>
          <CollapsibleSidebar 
            isOpen={sidebarOpen} 
            isCollapsed={sidebarCollapsed}
            onClose={handleCloseSidebar} 
          />
        </div>
        
        {/* Main Content Area */}
        <div className="admin-content">
          <main className="admin-main">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Mobile Toggle Button */}
      <button 
        className="mobile-menu-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? '✕' : '☰'}
      </button>
    </div>
  );
};

export default AdminLayout;
