import React, { useState, useEffect } from 'react';
import './UserPages.css';
import { userDashboardService } from '../../services/api';
import { useUser } from '../../contexts/UserContext';

// ========== DASHBOARD ==========
export const UserDashboard: React.FC = () => {
  const { user } = useUser();
  const [stats, setStats] = useState<any>(null);
  const [activity, setActivity] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsRes, activityRes, notificationsRes] = await Promise.all([
        userDashboardService.getStats(),
        userDashboardService.getUserActivity(),
        userDashboardService.getNotifications()
      ]);
      
      setStats(statsRes.data);
      setActivity(activityRes.data.slice(0, 5));
      setNotifications(notificationsRes.data.filter((n: any) => !n.isRead).slice(0, 5));
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Welcome back, {user?.name || user?.username}! 👋</h2>
        <p>Here's what's happening with your projects today.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>📁</span>
          <h3>{stats?.totalProjects || 0}</h3>
          <p>Total Projects</p>
        </div>

        <div className="stat-card">
          <span>🚀</span>
          <h3>{stats?.activeProjects || 0}</h3>
          <p>Active Projects</p>
        </div>

        <div className="stat-card">
          <span>✅</span>
          <h3>{stats?.completedProjects || 0}</h3>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <span>🔔</span>
          <h3>{notifications.length}</h3>
          <p>Notifications</p>
        </div>
      </div>

      <div className="main-content">
        <div className="activity-card">
          <div className="card-header">
            <h3>Recent Activity</h3>
          </div>
          {activity.length > 0 ? (
            activity.map((act, idx) => (
              <div key={idx} className="activity-item">
                <span className="dot"></span>
                <div>
                  <p>{act.action}</p>
                  <small>{new Date(act.createdAt).toLocaleString()}</small>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-state">No recent activity</p>
          )}
        </div>

        <div className="notifications-card">
          <h3>Notifications</h3>
          {notifications.length > 0 ? (
            notifications.map((notif, idx) => (
              <div key={idx} className="notification-item">
                <p>{notif.message}</p>
                <small>{new Date(notif.createdAt).toLocaleString()}</small>
              </div>
            ))
          ) : (
            <p className="empty-state">No new notifications</p>
          )}
        </div>
      </div>

      <div className="quick-actions">
        <button onClick={() => window.location.href = '/user/projects'}>View Projects</button>
        <button onClick={() => window.location.href = '/user/messages'}>Messages</button>
        <button onClick={() => window.location.href = '/user/support'}>Support</button>
        <button onClick={() => window.location.href = '/user/profile'}>Settings</button>
      </div>
    </div>
  );
};

// ========== MY PROJECTS ==========
export const UserProjects: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    projectUrl: '',
    technologies: '',
    budget: ''
  });

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await userDashboardService.getProjects();
      setProjects(response.data);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProject) {
        const response = await userDashboardService.updateProject(editingProject.id, formData);
        setProjects(prev => prev.map(p => p.id === editingProject.id ? response.data : p));
      } else {
        const response = await userDashboardService.createProject(formData);
        setProjects(prev => [response.data, ...prev]);
      }
      resetForm();
    } catch (error) {
      console.error('Error saving project:', error);
      alert('Failed to save project');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await userDashboardService.deleteProject(id);
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      const response = await userDashboardService.updateStatus(id, status);
      setProjects(prev => prev.map(p => p.id === id ? response.data : p));
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const startEdit = (project: any) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl || '',
      projectUrl: project.projectUrl || '',
      technologies: project.technologies || '',
      budget: project.budget || ''
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', imageUrl: '', projectUrl: '', technologies: '', budget: '' });
    setEditingProject(null);
    setShowForm(false);
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="user-page">
      <div className="page-header">
        <h1>My Projects</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          + New Project
        </button>
      </div>

      {showForm && (
        <div className="request-form">
          <h3>{editingProject ? 'Edit Project' : 'Create New Project'}</h3>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Project Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Image URL (optional)"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            />
            <input
              type="text"
              placeholder="Project URL (optional)"
              value={formData.projectUrl}
              onChange={(e) => setFormData({ ...formData, projectUrl: e.target.value })}
            />
            <input
              type="text"
              placeholder="Technologies (comma separated)"
              value={formData.technologies}
              onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
            />
            <input
              type="number"
              placeholder="Budget ($)"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            />
            <div className="form-actions">
              <button type="submit" className="btn-primary">Save</button>
              <button type="button" className="btn-secondary" onClick={resetForm}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="projects-grid">
        {projects.length > 0 ? (
          projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-status">
                <select 
                  value={project.status} 
                  onChange={(e) => handleStatusChange(project.id, e.target.value)}
                  className="status-select"
                >
                  <option value="PENDING">Pending</option>
                  <option value="ONGOING">Ongoing</option>
                  <option value="COMPLETED">Completed</option>
                </select>
              </div>
              {project.budget && <p className="project-budget">Budget: ${project.budget}</p>}
              <div className="project-actions">
                <button className="btn-edit" onClick={() => startEdit(project)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(project.id)}>Delete</button>
              </div>
            </div>
          ))
        ) : (
          <p className="empty-state">No projects yet. Create your first project!</p>
        )}
      </div>
    </div>
  );
};

// ========== MESSAGES ==========
export const UserMessages: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const response = await userDashboardService.getUserActivity();
      const messageActivities = response.data.filter((a: any) => a.action.includes('message'));
      setMessages(messageActivities);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const handleSend = () => {
    if (newMessage.trim()) {
      alert('Message functionality coming soon!');
      setNewMessage('');
    }
  };

  return (
    <div className="user-page">
      <h1>Messages</h1>
      <div className="chat-container">
        <div className="messages-list">
          {messages.length > 0 ? (
            messages.map((msg, idx) => (
              <div key={idx} className="message user-msg">
                <div className="message-content">{msg.action}</div>
                <div className="message-time">{new Date(msg.createdAt).toLocaleString()}</div>
              </div>
            ))
          ) : (
            <p className="empty-state">No messages yet</p>
          )}
        </div>
        <div className="message-input">
          <input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
};

// ========== SUPPORT ==========
export const UserSupport: React.FC = () => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const response = await userDashboardService.getNotifications();
      setNotifications(response.data);
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id: number) => {
    try {
      await userDashboardService.markNotificationAsRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await userDashboardService.deleteNotification(id);
      setNotifications(prev => prev.filter(n => n.id !== id));
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="user-page">
      <h1>Notifications & Support</h1>

      <div className="notifications-section">
        <h3>🔔 Notifications</h3>
        {notifications.length > 0 ? (
          <div className="notifications-list">
            {notifications.map((notif) => (
              <div key={notif.id} className={`notification-card ${notif.isRead ? 'read' : 'unread'}`}>
                <p>{notif.message}</p>
                <small>{new Date(notif.createdAt).toLocaleString()}</small>
                <div className="notification-actions">
                  {!notif.isRead && (
                    <button onClick={() => handleMarkAsRead(notif.id)} className="btn-mark-read">
                      Mark as Read
                    </button>
                  )}
                  <button onClick={() => handleDelete(notif.id)} className="btn-delete-small">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state">No notifications</p>
        )}
      </div>
    </div>
  );
};

// ========== TRANSACTIONS ==========
export const UserTransactions: React.FC = () => {
  return (
    <div className="user-page">
      <h1>Transactions</h1>
      <p className="empty-state">Transaction history coming soon</p>
    </div>
  );
};

// ========== PROFILE ==========
export const UserProfile: React.FC = () => {
  const { user, setUser, refreshUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({ name: user.name, email: user.email });
    }
  }, [user]);

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await userDashboardService.updateProfile(formData);
      setUser(response.data);
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="loading">Loading...</div>;

  return (
    <div className="user-page">
      <h1>Profile / Settings</h1>
      <div className="profile-card">
        <div className="profile-avatar">👤</div>
        {isEditing ? (
          <div className="profile-form">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <div className="form-actions">
              <button className="btn-primary" onClick={handleSave} disabled={loading}>
                {loading ? 'Saving...' : 'Save'}
              </button>
              <button className="btn-secondary" onClick={() => setIsEditing(false)} disabled={loading}>Cancel</button>
            </div>
          </div>
        ) : (
          <>
            <h2>{user.name}</h2>
            <p className="profile-email">{user.email}</p>
            <p className="profile-username">@{user.username}</p>
            <p className="profile-role">Role: {user.role}</p>
            <button className="btn-primary" onClick={() => setIsEditing(true)}>Edit Profile</button>
          </>
        )}
      </div>
    </div>
  );
};

// ========== SAVED PROJECTS ==========
export const UserSavedProjects: React.FC = () => {
  const [savedProjects, setSavedProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSavedProjects();
  }, []);

  const loadSavedProjects = async () => {
    try {
      const response = await userDashboardService.getSavedProjects();
      setSavedProjects(response.data);
    } catch (error) {
      console.error('Error loading saved projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (projectId: number) => {
    try {
      await userDashboardService.unsaveProject(projectId);
      setSavedProjects(prev => prev.filter(p => p.id !== projectId));
    } catch (error) {
      console.error('Error unsaving project:', error);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="user-page">
      <h1>Saved Projects</h1>
      <div className="projects-grid">
        {savedProjects.length > 0 ? (
          savedProjects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-status">
                <span className={`status-badge ${project.status?.toLowerCase()}`}>
                  {project.status}
                </span>
              </div>
              {project.budget && <p className="project-budget">Budget: ${project.budget}</p>}
              <button className="btn-delete" onClick={() => handleUnsave(project.id)}>
                ❤️ Remove from Saved
              </button>
            </div>
          ))
        ) : (
          <p className="empty-state">No saved projects yet</p>
        )}
      </div>
    </div>
  );
};


