import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLayout } from './LayoutContext';

// ========== NAVBAR COMPONENT ==========
const Navbar: React.FC = () => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { currentUser } = useLayout();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    if (showProfileMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileMenu]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setShowProfileMenu(false);
    navigate('/login');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Implement search functionality
      console.log('Searching for:', searchQuery);
    }
  };

  return (
    <div className="user-navbar">
      <div className="navbar-left">
        <form className="search-bar" onSubmit={handleSearch}>
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input 
            type="text" 
            placeholder="Search projects, tasks, messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search"
          />
        </form>
      </div>
      
      <div className="navbar-right">
        <Link 
          to="/user/notifications" 
          className="navbar-icon-btn" 
          title="Notifications"
          aria-label="Notifications (3 unread)"
        >
          <span aria-hidden="true">🔔</span>
          <span className="badge" aria-label="3 unread notifications">3</span>
        </Link>
        
        <Link 
          to="/user/messages" 
          className="navbar-icon-btn" 
          title="Messages"
          aria-label="Messages (5 unread)"
        >
          <span aria-hidden="true">📨</span>
          <span className="badge" aria-label="5 unread messages">5</span>
        </Link>
        
        <button 
          className="theme-toggle" 
          title="Toggle Theme"
          aria-label="Toggle dark mode"
          onClick={() => console.log('Theme toggle clicked')}
        >
          <span aria-hidden="true">🌙</span>
        </button>
        
        <div className="profile-dropdown" ref={dropdownRef}>
          <button 
            className="profile-btn"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            aria-expanded={showProfileMenu}
            aria-haspopup="true"
            aria-label="User menu"
          >
            <div className="profile-avatar" aria-hidden="true">{currentUser.avatar}</div>
            <span className="profile-name">{currentUser.name}</span>
            <span className="dropdown-arrow" aria-hidden="true">▼</span>
          </button>
          
          {showProfileMenu && (
            <div className="dropdown-menu" role="menu">
              <Link 
                to="/user/profile" 
                className="dropdown-item"
                role="menuitem"
                onClick={() => setShowProfileMenu(false)}
              >
                <span aria-hidden="true">👤</span> My Profile
              </Link>
              <Link 
                to="/user/profile" 
                className="dropdown-item"
                role="menuitem"
                onClick={() => setShowProfileMenu(false)}
              >
                <span aria-hidden="true">⚙️</span> Settings
              </Link>
              <div className="dropdown-divider" role="separator"></div>
              <button 
                className="dropdown-item logout" 
                onClick={handleLogout}
                role="menuitem"
              >
                <span aria-hidden="true">🚪</span> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
