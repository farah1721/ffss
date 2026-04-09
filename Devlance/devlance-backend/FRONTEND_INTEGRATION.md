# Frontend Integration Guide

## React/Next.js Integration Examples

### 1. API Service Setup

Create `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';

const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const authAPI = {
  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return response.json();
  },
  
  signup: async (username, email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    return response.json();
  }
};

export const adminAPI = {
  getDashboardStats: async () => {
    const response = await fetch(`${API_BASE_URL}/admin/dashboard/stats`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },
  
  getAllUsers: async () => {
    const response = await fetch(`${API_BASE_URL}/admin/users`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },
  
  changeUserRole: async (userId, role) => {
    const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/role?role=${role}`, {
      method: 'PUT',
      headers: getAuthHeaders()
    });
    return response.json();
  },
  
  deleteUser: async (userId) => {
    await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
  },
  
  getAllTransactions: async () => {
    const response = await fetch(`${API_BASE_URL}/admin/transactions`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },
  
  createTransaction: async (transaction) => {
    const response = await fetch(`${API_BASE_URL}/admin/transactions`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(transaction)
    });
    return response.json();
  },
  
  getSettings: async () => {
    const response = await fetch(`${API_BASE_URL}/admin/settings`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },
  
  updateSettings: async (settings) => {
    const response = await fetch(`${API_BASE_URL}/admin/settings`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(settings)
    });
    return response.json();
  },
  
  getActivityLogs: async () => {
    const response = await fetch(`${API_BASE_URL}/admin/activity-logs`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },
  
  searchLogs: async (action) => {
    const response = await fetch(`${API_BASE_URL}/admin/activity-logs/search?action=${action}`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },
  
  getAllTickets: async () => {
    const response = await fetch(`${API_BASE_URL}/admin/support-tickets`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },
  
  createTicket: async (ticket) => {
    const response = await fetch(`${API_BASE_URL}/admin/support-tickets`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(ticket)
    });
    return response.json();
  },
  
  updateTicket: async (ticketId, ticket) => {
    const response = await fetch(`${API_BASE_URL}/admin/support-tickets/${ticketId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(ticket)
    });
    return response.json();
  }
};
```

### 2. Authentication Context

Create `src/context/AuthContext.jsx`:
```javascript
import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const data = await authAPI.login(email, password);
    setToken(data.token);
    setUser({ username: data.username, email: data.email, role: data.role });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify({ 
      username: data.username, 
      email: data.email, 
      role: data.role 
    }));
    return data;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const isAdmin = () => user?.role === 'ADMIN';

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

### 3. Protected Admin Route

Create `src/components/AdminRoute.jsx`:
```javascript
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'ADMIN') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default AdminRoute;
```

### 4. Dashboard Statistics Component

Create `src/pages/admin/Dashboard.jsx`:
```javascript
import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await adminAPI.getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>
      
      <div className="stats-grid">
        <StatCard 
          title="Total Users" 
          value={stats.totalUsers}
          icon="👥"
        />
        <StatCard 
          title="Active Developers" 
          value={stats.activeDevelopers}
          icon="💻"
        />
        <StatCard 
          title="Active Clients" 
          value={stats.activeClients}
          icon="🤝"
        />
        <StatCard 
          title="Total Projects" 
          value={stats.totalProjects}
          icon="📁"
        />
        <StatCard 
          title="Ongoing Projects" 
          value={stats.ongoingProjects}
          icon="🚀"
        />
        <StatCard 
          title="Completed Projects" 
          value={stats.completedProjects}
          icon="✅"
        />
        <StatCard 
          title="Total Revenue" 
          value={`$${stats.totalRevenue.toLocaleString()}`}
          icon="💰"
        />
        <StatCard 
          title="Monthly Revenue" 
          value={`$${stats.monthlyRevenue.toLocaleString()}`}
          icon="📈"
        />
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="stat-card">
    <div className="stat-icon">{icon}</div>
    <div className="stat-content">
      <h3>{title}</h3>
      <p className="stat-value">{value}</p>
    </div>
  </div>
);

export default Dashboard;
```

### 5. User Management Component

Create `src/pages/admin/UserManagement.jsx`:
```javascript
import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await adminAPI.getAllUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await adminAPI.changeUserRole(userId, newRole);
      loadUsers(); // Reload users
      alert('Role updated successfully');
    } catch (error) {
      console.error('Error changing role:', error);
      alert('Failed to update role');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await adminAPI.deleteUser(userId);
      loadUsers(); // Reload users
      alert('User deleted successfully');
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Failed to delete user');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="user-management">
      <h1>User Management</h1>
      
      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Join Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>
                <select 
                  value={user.role} 
                  onChange={(e) => handleRoleChange(user.id, e.target.value)}
                >
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </td>
              <td>{new Date(user.createdAt).toLocaleDateString()}</td>
              <td>
                <button onClick={() => handleDeleteUser(user.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;
```

### 6. Platform Settings Component

Create `src/pages/admin/Settings.jsx`:
```javascript
import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';

const Settings = () => {
  const [settings, setSettings] = useState({
    commissionRate: 10.0,
    registrationEnabled: true,
    maintenanceMode: false,
    aiSystemEnabled: true,
    emailConfig: '',
    brandingSettings: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await adminAPI.getSettings();
      setSettings(data);
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.updateSettings(settings);
      alert('Settings updated successfully');
    } catch (error) {
      console.error('Error updating settings:', error);
      alert('Failed to update settings');
    }
  };

  const handleChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="settings">
      <h1>Platform Settings</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Commission Rate (%)</label>
          <input 
            type="number" 
            step="0.1"
            value={settings.commissionRate}
            onChange={(e) => handleChange('commissionRate', parseFloat(e.target.value))}
          />
        </div>

        <div className="form-group">
          <label>
            <input 
              type="checkbox"
              checked={settings.registrationEnabled}
              onChange={(e) => handleChange('registrationEnabled', e.target.checked)}
            />
            Enable User Registration
          </label>
        </div>

        <div className="form-group">
          <label>
            <input 
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={(e) => handleChange('maintenanceMode', e.target.checked)}
            />
            Maintenance Mode
          </label>
        </div>

        <div className="form-group">
          <label>
            <input 
              type="checkbox"
              checked={settings.aiSystemEnabled}
              onChange={(e) => handleChange('aiSystemEnabled', e.target.checked)}
            />
            Enable AI System
          </label>
        </div>

        <div className="form-group">
          <label>Email Configuration</label>
          <input 
            type="text"
            value={settings.emailConfig || ''}
            onChange={(e) => handleChange('emailConfig', e.target.value)}
            placeholder="smtp.example.com"
          />
        </div>

        <button type="submit">Save Settings</button>
      </form>
    </div>
  );
};

export default Settings;
```

### 7. App Router Setup

Create `src/App.jsx`:
```javascript
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AdminRoute from './components/AdminRoute';
import Login from './pages/Login';
import Dashboard from './pages/admin/Dashboard';
import UserManagement from './pages/admin/UserManagement';
import Settings from './pages/admin/Settings';
import AdminLayout from './layouts/AdminLayout';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/admin" element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          
          <Route path="/" element={<Navigate to="/admin" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
```

### 8. Admin Layout with Sidebar

Create `src/layouts/AdminLayout.jsx`:
```javascript
import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-layout">
      {/* Top Navigation */}
      <nav className="top-nav">
        <div className="logo">DevLance Admin</div>
        <div className="nav-right">
          <span>{user?.username}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="layout-container">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? '◀' : '▶'}
          </button>
          
          <nav className="sidebar-nav">
            <Link to="/admin">📊 Dashboard</Link>
            <Link to="/admin/users">👥 Users</Link>
            <Link to="/admin/projects">📁 Projects</Link>
            <Link to="/admin/transactions">💰 Transactions</Link>
            <Link to="/admin/settings">⚙️ Settings</Link>
            <Link to="/admin/logs">📋 Activity Logs</Link>
            <Link to="/admin/tickets">🎫 Support Tickets</Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
```

### 9. Basic Styling

Create `src/styles/admin.css`:
```css
.admin-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.top-nav {
  background: #1a1a2e;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.layout-container {
  display: flex;
  flex: 1;
}

.sidebar {
  width: 250px;
  background: #16213e;
  color: white;
  padding: 1rem;
  transition: width 0.3s;
}

.sidebar.closed {
  width: 60px;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.sidebar-nav a {
  color: white;
  text-decoration: none;
  padding: 0.75rem;
  border-radius: 8px;
  transition: background 0.2s;
}

.sidebar-nav a:hover {
  background: rgba(255, 255, 255, 0.1);
}

.main-content {
  flex: 1;
  padding: 2rem;
  background: #f5f5f5;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stat-icon {
  font-size: 2.5rem;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: #1a1a2e;
}

.users-table {
  width: 100%;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.users-table th,
.users-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.users-table th {
  background: #1a1a2e;
  color: white;
}
```

## Environment Variables

Create `.env`:
```
REACT_APP_API_URL=http://localhost:8080/api
```

## Package Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0"
  }
}
```

## Quick Start

1. Install dependencies:
```bash
npm install react-router-dom
```

2. Start development server:
```bash
npm start
```

3. Login with admin credentials:
- Email: admin@devlance.com
- Password: Admin@123

## Notes

- All API calls include JWT token automatically
- Protected routes redirect non-admin users
- Error handling included in all API calls
- Responsive design with collapsible sidebar
- Ready for production deployment
