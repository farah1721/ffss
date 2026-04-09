import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavbar from '../../components/Admin/AdminNavbar/AdminNavbar';
import { userService, activityService, dashboardService } from '../../services/api';
import './AdminDashboardFull.css';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Banned' | 'Suspended';
  registrationDate: string;
  lastLogin?: string;
}

interface Activity {
  id: number;
  action: string;
  user: string;
  timestamp: string;
  type: 'registration' | 'login' | 'logout' | 'update' | 'delete' | 'ban' | 'system';
  avatar?: string;
}

const AdminDashboardFull: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [stats, setStats] = useState({
    totalUsers: 0,
    newUsersToday: 0,
    activeUsers: 0,
    bannedUsers: 0
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (!token || !user) {
      navigate('/login');
      return;
    }

    const userData = JSON.parse(user);
    if (!userData.role || !userData.role.includes('ADMIN')) {
      navigate('/');
      return;
    }

    loadDashboardData();
    
    const interval = setInterval(loadDashboardData, 30000);
    return () => clearInterval(interval);
  }, [navigate]);

  const loadDashboardData = useCallback(async () => {
    try {
      setError(null);
      
      const [usersResponse, activitiesResponse, statsResponse] = await Promise.all([
        userService.getAll().catch(() => ({ data: [] })),
        activityService.getRecent(20).catch(() => ({ data: [] })),
        dashboardService.getStats().catch(() => ({ data: { totalUsers: 0, newUsersToday: 0, activeUsers: 0, bannedUsers: 0 } }))
      ]);

      const usersData = usersResponse.data.map((user: any) => ({
        id: user.id,
        name: user.name || user.username,
        email: user.email,
        role: user.role || 'USER',
        status: user.status || 'Active',
        registrationDate: user.createdAt || user.registrationDate || new Date().toISOString(),
        lastLogin: user.lastLogin
      }));

      setUsers(usersData);

      const activitiesData = activitiesResponse.data.map((activity: any, index: number) => ({
        id: activity.id || index,
        action: activity.action || activity.description,
        user: activity.user || activity.username || 'System',
        timestamp: formatTimestamp(activity.timestamp || activity.createdAt),
        type: determineActivityType(activity.action || activity.description)
      }));

      setActivities(activitiesData);

      const statsData = statsResponse.data;
      setStats({
        totalUsers: statsData.totalUsers || usersData.length,
        newUsersToday: statsData.newUsersToday || calculateNewUsersToday(usersData),
        activeUsers: statsData.activeUsers || usersData.filter((u: User) => u.status === 'Active').length,
        bannedUsers: statsData.bannedUsers || usersData.filter((u: User) => u.status === 'Banned' || u.status === 'Suspended').length
      });

    } catch (error: any) {
      console.error('Dashboard error:', error);
      setError('Failed to load dashboard data. Using fallback data.');
      loadFallbackData();
    } finally {
      setLoading(false);
    }
  }, []);

  const loadFallbackData = () => {
    const mockUsers: User[] = [
      {
        id: 1,
        name: 'Ahmed Hassan',
        email: 'ahmed@example.com',
        role: 'USER',
        status: 'Active',
        registrationDate: '2024-01-15',
        lastLogin: '2024-01-20 10:30'
      },
      {
        id: 2,
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        role: 'ADMIN',
        status: 'Active',
        registrationDate: '2024-01-10',
        lastLogin: '2024-01-20 09:15'
      }
    ];

    const mockActivities: Activity[] = [
      {
        id: 1,
        action: 'Ahmed Hassan created a new account',
        user: 'Ahmed Hassan',
        timestamp: '2 minutes ago',
        type: 'registration'
      },
      {
        id: 2,
        action: 'Sarah Johnson logged in',
        user: 'Sarah Johnson',
        timestamp: '5 minutes ago',
        type: 'login'
      }
    ];

    setUsers(mockUsers);
    setActivities(mockActivities);
    setStats({
      totalUsers: mockUsers.length,
      newUsersToday: 0,
      activeUsers: mockUsers.filter(u => u.status === 'Active').length,
      bannedUsers: 0
    });
  };

  const formatTimestamp = (timestamp: string): string => {
    if (!timestamp) return 'Unknown';
    
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
  };

  const determineActivityType = (action: string): Activity['type'] => {
    const actionLower = action.toLowerCase();
    if (actionLower.includes('register') || actionLower.includes('created')) return 'registration';
    if (actionLower.includes('login') || actionLower.includes('logged in')) return 'login';
    if (actionLower.includes('logout') || actionLower.includes('logged out')) return 'logout';
    if (actionLower.includes('update') || actionLower.includes('edit')) return 'update';
    if (actionLower.includes('delete') || actionLower.includes('removed')) return 'delete';
    if (actionLower.includes('ban') || actionLower.includes('suspend')) return 'ban';
    return 'system';
  };

  const calculateNewUsersToday = (users: User[]): number => {
    const today = new Date().toISOString().split('T')[0];
    return users.filter(u => u.registrationDate.split('T')[0] === today).length;
  };

  const addActivity = (action: string, user: string, type: Activity['type']) => {
    const newActivity: Activity = {
      id: Date.now(),
      action,
      user,
      timestamp: 'Just now',
      type
    };
    setActivities(prev => [newActivity, ...prev].slice(0, 20));
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setEditMode(false);
    setShowUserModal(true);
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setEditMode(true);
    setShowUserModal(true);
  };

  const handleBanUser = async (user: User) => {
    try {
      const newStatus = user.status === 'Banned' ? 'Active' : 'Banned';
      
      await userService.updateStatus(user.id, newStatus);
      
      const updatedUsers = users.map(u =>
        u.id === user.id ? { ...u, status: newStatus as User['status'] } : u
      );
      setUsers(updatedUsers);
      
      addActivity(
        `${user.name} was ${newStatus === 'Banned' ? 'banned' : 'unbanned'}`,
        'Admin',
        'ban'
      );
      
      updateStats(updatedUsers);
    } catch (error) {
      console.error('Error updating user status:', error);
      alert('Failed to update user status');
    }
  };

  const handleDeleteUser = async (user: User) => {
    if (!window.confirm(`Are you sure you want to delete ${user.name}?`)) return;
    
    try {
      await userService.delete(user.id);
      
      const updatedUsers = users.filter(u => u.id !== user.id);
      setUsers(updatedUsers);
      
      addActivity(`${user.name}'s account was deleted`, 'Admin', 'delete');
      
      updateStats(updatedUsers);
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Failed to delete user');
    }
  };

  const handleChangeRole = async (user: User, newRole: string) => {
    try {
      await userService.updateRole(user.id, newRole);
      
      const updatedUsers = users.map(u =>
        u.id === user.id ? { ...u, role: newRole } : u
      );
      setUsers(updatedUsers);
      
      addActivity(`${user.name}'s role changed to ${newRole}`, 'Admin', 'update');
    } catch (error) {
      console.error('Error updating user role:', error);
      alert('Failed to update user role');
    }
  };

  const handleSaveUser = async () => {
    if (!selectedUser) return;
    
    try {
      await userService.update(selectedUser.id, {
        name: selectedUser.name,
        email: selectedUser.email,
        role: selectedUser.role,
        status: selectedUser.status
      });
      
      const updatedUsers = users.map(u =>
        u.id === selectedUser.id ? selectedUser : u
      );
      setUsers(updatedUsers);
      
      addActivity(`${selectedUser.name}'s profile was updated`, 'Admin', 'update');
      
      updateStats(updatedUsers);
      
      setShowUserModal(false);
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Failed to update user');
    }
  };

  const updateStats = (updatedUsers: User[]) => {
    setStats({
      totalUsers: updatedUsers.length,
      newUsersToday: calculateNewUsersToday(updatedUsers),
      activeUsers: updatedUsers.filter(u => u.status === 'Active').length,
      bannedUsers: updatedUsers.filter(u => u.status === 'Banned' || u.status === 'Suspended').length
    });
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'registration': return '👤';
      case 'login': return '🔓';
      case 'logout': return '🔒';
      case 'update': return '✏️';
      case 'delete': return '🗑️';
      case 'ban': return '⛔';
      case 'system': return '⚙️';
      default: return '📌';
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Active': return 'status-active';
      case 'Banned': return 'status-banned';
      case 'Suspended': return 'status-suspended';
      default: return '';
    }
  };

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case 'SUPER_ADMIN': return 'role-super-admin';
      case 'ADMIN': return 'role-admin';
      case 'USER': return 'role-user';
      default: return '';
    }
  };

  if (loading) {
    return (
      <div className="admin-dashboard-full">
        <AdminNavbar onToggleSidebar={() => {}} />
        <div className="loading-container">
          <div className="spinner-large"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-full">
      <AdminNavbar onToggleSidebar={() => {}} />

      <div className="dashboard-container">
        {error && (
          <div className="error-banner">
            <span>⚠️</span>
            <p>{error}</p>
          </div>
        )}

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>{stats.totalUsers}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✨</div>
            <div className="stat-content">
              <h3>{stats.newUsersToday}</h3>
              <p>New Today</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✓</div>
            <div className="stat-content">
              <h3>{stats.activeUsers}</h3>
              <p>Active Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⛔</div>
            <div className="stat-content">
              <h3>{stats.bannedUsers}</h3>
              <p>Banned/Suspended</p>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="activity-section">
            <div className="section-header">
              <h2>Recent Activity</h2>
              <span className="live-indicator">● Live</span>
            </div>
            <div className="activity-list">
              {activities.map(activity => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon">{getActivityIcon(activity.type)}</div>
                  <div className="activity-content">
                    <p className="activity-action">{activity.action}</p>
                    <span className="activity-time">{activity.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="user-management-section">
            <div className="section-header">
              <h2>User Management</h2>
            </div>

            <div className="filters-bar">
              <div className="search-box">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Roles</option>
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
                <option value="SUPER_ADMIN">Super Admin</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Status</option>
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
                <option value="Banned">Banned</option>
              </select>
            </div>

            <div className="users-table-container">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Registration</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td>
                        <div className="user-cell">
                          <div className="user-avatar">{user.name.charAt(0)}</div>
                          <span>{user.name}</span>
                        </div>
                      </td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`role-badge ${getRoleBadgeClass(user.role)}`}>
                          {user.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge ${getStatusBadgeClass(user.status)}`}>
                          {user.status}
                        </span>
                      </td>
                      <td>{new Date(user.registrationDate).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="action-btn view-btn"
                            onClick={() => handleViewUser(user)}
                            title="View"
                          >
                            👁️
                          </button>
                          <button
                            className="action-btn edit-btn"
                            onClick={() => handleEditUser(user)}
                            title="Edit"
                          >
                            ✏️
                          </button>
                          <button
                            className={`action-btn ${user.status === 'Banned' ? 'unban-btn' : 'ban-btn'}`}
                            onClick={() => handleBanUser(user)}
                            title={user.status === 'Banned' ? 'Unban' : 'Ban'}
                          >
                            {user.status === 'Banned' ? '✓' : '⛔'}
                          </button>
                          <button
                            className="action-btn delete-btn"
                            onClick={() => handleDeleteUser(user)}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {showUserModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowUserModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editMode ? 'Edit User' : 'User Details'}</h3>
              <button className="close-btn" onClick={() => setShowUserModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={selectedUser.name}
                  onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                  disabled={!editMode}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={selectedUser.email}
                  onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                  disabled={!editMode}
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select
                  value={selectedUser.role}
                  onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })}
                  disabled={!editMode}
                >
                  <option value="USER">User</option>
                  <option value="ADMIN">Admin</option>
                  <option value="SUPER_ADMIN">Super Admin</option>
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={selectedUser.status}
                  onChange={(e) => setSelectedUser({ ...selectedUser, status: e.target.value as User['status'] })}
                  disabled={!editMode}
                >
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                  <option value="Banned">Banned</option>
                </select>
              </div>
              <div className="form-group">
                <label>Registration Date</label>
                <input
                  type="text"
                  value={new Date(selectedUser.registrationDate).toLocaleDateString()}
                  disabled
                />
              </div>
              {selectedUser.lastLogin && (
                <div className="form-group">
                  <label>Last Login</label>
                  <input type="text" value={selectedUser.lastLogin} disabled />
                </div>
              )}
            </div>
            {editMode && (
              <div className="modal-footer">
                <button className="btn-cancel" onClick={() => setShowUserModal(false)}>
                  Cancel
                </button>
                <button className="btn-save" onClick={handleSaveUser}>
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardFull;
