import React, { useState, useEffect, useRef } from 'react';
import './AdminNavbar.css';

interface AdminNavbarProps {
  onToggleSidebar: () => void;
}

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

const AdminNavbar: React.FC<AdminNavbarProps> = ({ onToggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: 'New User Registration',
      message: 'John Doe has registered as a new user',
      time: '5 min ago',
      isRead: false,
      type: 'info'
    },
    {
      id: 2,
      title: 'Project Completed',
      message: 'E-commerce website project has been completed',
      time: '1 hour ago',
      isRead: false,
      type: 'success'
    },
    {
      id: 3,
      title: 'Payment Received',
      message: 'Payment of $500 received from client',
      time: '2 hours ago',
      isRead: false,
      type: 'success'
    },
    {
      id: 4,
      title: 'System Alert',
      message: 'Server backup completed successfully',
      time: '3 hours ago',
      isRead: true,
      type: 'info'
    }
  ]);

  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const userName = user.name || 'Admin User';
  const userRole = user.role || 'ADMIN';
  const userInitial = userName.charAt(0).toUpperCase();

  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const handleNotificationClick = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return '✓';
      case 'warning': return '⚠';
      case 'error': return '✕';
      default: return 'ℹ';
    }
  };

  return (
    <nav className="admin-navbar-modern">
      {/* LEFT SECTION - Toggle + Logo */}
      <div className="navbar-left">
        <button 
          className="sidebar-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle Sidebar"
        >
          ☰
        </button>
        
        <div className="navbar-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">DevLance Admin</span>
        </div>
      </div>

      {/* CENTER SECTION - Search */}
      <div className="navbar-center">
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search users, projects, reports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button 
              className="search-clear"
              onClick={() => setSearchQuery('')}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* RIGHT SECTION - Actions */}
      <div className="navbar-right">
        {/* Role Badge */}
        <div className="role-badge">
          <span className="role-icon">👤</span>
          <span className="role-text">{userRole === 'ADMIN' ? 'Admin' : 'Super Admin'}</span>
        </div>

        {/* Notifications */}
        <div className="navbar-item" ref={notificationRef}>
          <button
            className="icon-button"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <span className="icon">🔔</span>
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="dropdown-panel notifications-panel">
              <div className="dropdown-header">
                <h3>Notifications</h3>
                {unreadCount > 0 && (
                  <button 
                    className="mark-read-btn"
                    onClick={handleMarkAllAsRead}
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              <div className="notifications-list">
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`notification-item ${!notification.isRead ? 'unread' : ''}`}
                      onClick={() => handleNotificationClick(notification.id)}
                    >
                      <div className={`notification-icon ${notification.type}`}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="notification-content">
                        <h4>{notification.title}</h4>
                        <p>{notification.message}</p>
                        <span className="notification-time">{notification.time}</span>
                      </div>
                      {!notification.isRead && <span className="unread-dot"></span>}
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <span className="empty-icon">📭</span>
                    <p>No notifications</p>
                  </div>
                )}
              </div>

              <div className="dropdown-footer">
                <button className="view-all-btn">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="navbar-item" ref={profileRef}>
          <button
            className="profile-button"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="user-avatar">{userInitial}</div>
            <div className="user-info">
              <span className="user-name">{userName}</span>
              <span className="user-role">{userRole}</span>
            </div>
            <span className="dropdown-arrow">▼</span>
          </button>

          {showProfileMenu && (
            <div className="dropdown-panel profile-panel">
              <div className="profile-header">
                <div className="profile-avatar-large">{userInitial}</div>
                <div className="profile-info">
                  <h3>{userName}</h3>
                  <p>{user.email || 'admin@devlance.com'}</p>
                </div>
              </div>

              <div className="profile-menu">
                <button className="menu-item">
                  <span className="menu-icon">👤</span>
                  <span>Profile</span>
                </button>
                <button className="menu-item">
                  <span className="menu-icon">⚙️</span>
                  <span>Account Settings</span>
                </button>
                <button className="menu-item">
                  <span className="menu-icon">🔒</span>
                  <span>Change Password</span>
                </button>
                <div className="menu-divider"></div>
                <button className="menu-item logout" onClick={handleLogout}>
                  <span className="menu-icon">🚪</span>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
