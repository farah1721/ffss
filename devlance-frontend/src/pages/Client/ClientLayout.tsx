import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import ClientNavbar from './components/ClientNavbar';
import ClientSidebar from './components/ClientSidebar';
import './ClientLayout.css';

const ClientLayout: React.FC = () => {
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
    <div className="client-layout">
      <ClientSidebar 
        isOpen={sidebarOpen} 
        isCollapsed={sidebarCollapsed}
        onClose={handleCloseSidebar} 
      />
      
      <div className={`client-main ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <ClientNavbar onToggleSidebar={handleToggleSidebar} />
        
        <div className="client-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default ClientLayout;
