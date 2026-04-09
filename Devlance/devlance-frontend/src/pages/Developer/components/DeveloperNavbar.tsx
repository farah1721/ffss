import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DeveloperNavbar.css';

interface DeveloperNavbarProps {
  onToggleSidebar: () => void;
}

const DeveloperNavbar: React.FC<DeveloperNavbarProps> = ({ onToggleSidebar }) => {
  const [user, setUser] = useState<any>(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();

  const loadUser = () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  };

  useEffect(() => {
    loadUser();
    window.addEventListener('userChanged', loadUser);
    return () => window.removeEventListener('userChanged', loadUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('selectedRole');
    navigate('/login');
  };

  const switchRole = () => {
    navigate('/role-selection');
  };

  const userInitial = user?.name?.charAt(0).toUpperCase() || user?.username?.charAt(0).toUpperCase() || 'D';

  return (
    <nav className="developer-navbar">
      <div className="navbar-left">
        <button className="sidebar-toggle-btn" onClick={onToggleSidebar}>☰</button>
        <div className="navbar-title">
          <h1>Developer Dashboard</h1>
        </div>
      </div>

      <div className="navbar-right">
        <button className="switch-role-btn" onClick={switchRole}>
          <span>🔄</span>
          <span>Switch Role</span>
        </button>

        <div className="profile-section">
          <button className="profile-button" onClick={() => setShowProfileMenu(!showProfileMenu)}>
            <div className="user-avatar">{userInitial}</div>
            <div className="user-info">
              <span className="user-name">{user?.name || user?.username}</span>
              <span className="user-role">Developer</span>
            </div>
            <span className="dropdown-arrow">▼</span>
          </button>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <button className="menu-item" onClick={() => navigate('/developer/profile')}>
                <span>👤</span>
                <span>Profile</span>
              </button>
              <button className="menu-item" onClick={switchRole}>
                <span>🔄</span>
                <span>Switch to Client</span>
              </button>
              <div className="menu-divider"></div>
              <button className="menu-item logout" onClick={handleLogout}>
                <span>🚪</span>
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default DeveloperNavbar;
