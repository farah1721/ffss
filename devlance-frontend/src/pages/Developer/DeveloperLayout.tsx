import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import DeveloperNavbar from './components/DeveloperNavbar';
import DeveloperSidebar from './components/DeveloperSidebar';
import './DeveloperLayout.css';

const DeveloperLayout: React.FC = () => {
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
    <div className="developer-layout">
      <DeveloperSidebar 
        isOpen={sidebarOpen} 
        isCollapsed={sidebarCollapsed}
        onClose={handleCloseSidebar} 
      />
      
      <div className={`developer-main ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <DeveloperNavbar onToggleSidebar={handleToggleSidebar} />
        
        <div className="developer-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DeveloperLayout;
