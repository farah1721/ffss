// Files.tsx
import React, { useEffect, useState } from 'react';
import { userDashboardService } from '../../services/api';
import './Common.css';

export const Files: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [files, setFiles] = useState<any[]>([]);

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (selectedProject) loadFiles();
  }, [selectedProject]);

  const loadProjects = async () => {
    const res = await userDashboardService.getProjects();
    setProjects(res.data);
    if (res.data.length > 0) setSelectedProject(res.data[0].id);
  };

  const loadFiles = async () => {
    if (!selectedProject) return;
    const res = await userDashboardService.getProjectFiles(selectedProject);
    setFiles(res.data);
  };

  return (
    <div className="page-container">
      <h1>📎 Files</h1>
      
      <select 
        value={selectedProject || ''} 
        onChange={(e) => setSelectedProject(Number(e.target.value))}
        className="project-select"
      >
        {projects.map(p => (
          <option key={p.id} value={p.id}>{p.title}</option>
        ))}
      </select>

      <div className="files-grid">
        {files.length === 0 ? (
          <div className="empty-state">No files uploaded</div>
        ) : (
          files.map(file => (
            <div key={file.id} className="file-card">
              <div className="file-icon">📄</div>
              <div className="file-name">{file.fileName}</div>
              <a href={file.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-download">
                Download
              </a>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Messages.tsx
export const Messages: React.FC = () => {
  const [messages] = useState([
    { id: 1, from: 'Admin', content: 'Welcome to DevLance!', time: new Date() },
    { id: 2, from: 'Support', content: 'How can we help you?', time: new Date() }
  ]);
  const [newMessage, setNewMessage] = useState('');

  return (
    <div className="page-container">
      <h1>💬 Messages</h1>
      
      <div className="chat-container">
        <div className="messages-list">
          {messages.map(msg => (
            <div key={msg.id} className="message-item">
              <div className="message-avatar">👤</div>
              <div className="message-content">
                <strong>{msg.from}</strong>
                <p>{msg.content}</p>
                <span className="message-time">{msg.time.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="message-input">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
          />
          <button className="btn-send">Send</button>
        </div>
      </div>
    </div>
  );
};

// Notifications.tsx
export const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const res = await userDashboardService.getNotifications();
      setNotifications(res.data);
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  };

  const markAsRead = async (id: number) => {
    await userDashboardService.markNotificationAsRead(id);
    loadNotifications();
  };

  const deleteNotif = async (id: number) => {
    await userDashboardService.deleteNotification(id);
    loadNotifications();
  };

  return (
    <div className="page-container">
      <h1>🔔 Notifications</h1>
      
      {notifications.length === 0 ? (
        <div className="empty-state">No notifications</div>
      ) : (
        <div className="notifications-list">
          {notifications.map(notif => (
            <div key={notif.id} className={`notification-card ${notif.isRead ? 'read' : 'unread'}`}>
              <div className="notif-content">
                <p>{notif.message}</p>
                <span>{new Date(notif.createdAt).toLocaleString()}</span>
              </div>
              <div className="notif-actions">
                {!notif.isRead && (
                  <button onClick={() => markAsRead(notif.id)} className="btn-mark-read">
                    ✓
                  </button>
                )}
                <button onClick={() => deleteNotif(notif.id)} className="btn-delete">
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Activity.tsx
export const Activity: React.FC = () => {
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    loadActivity();
  }, []);

  const loadActivity = async () => {
    try {
      const res = await userDashboardService.getUserActivity();
      setActivities(res.data);
    } catch (error) {
      console.error('Error loading activity:', error);
    }
  };

  return (
    <div className="page-container">
      <h1>🧾 Activity Timeline</h1>
      
      <div className="activity-timeline">
        {activities.length === 0 ? (
          <div className="empty-state">No activity yet</div>
        ) : (
          activities.map((activity, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <p>{activity.action}</p>
                <span>{new Date(activity.timestamp).toLocaleString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Profile.tsx
export const Profile: React.FC = () => {
  const [profile, setProfile] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await userDashboardService.getProfile();
      setProfile(res.data);
      setFormData({ name: res.data.name || '', email: res.data.email });
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await userDashboardService.updateProfile(formData);
      setEditing(false);
      loadProfile();
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (!profile) return <div className="loading">Loading...</div>;

  return (
    <div className="page-container">
      <h1>👤 Profile</h1>
      
      <div className="profile-card">
        <div className="profile-avatar">👤</div>
        
        {editing ? (
          <form onSubmit={handleUpdate} className="profile-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button type="button" onClick={() => setEditing(false)} className="btn-cancel">
                Cancel
              </button>
              <button type="submit" className="btn-save">Save</button>
            </div>
          </form>
        ) : (
          <div className="profile-info">
            <h2>{profile.name || profile.username}</h2>
            <p>{profile.email}</p>
            <p className="role-badge">{profile.role}</p>
            <button onClick={() => setEditing(true)} className="btn-edit">
              Edit Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Settings.tsx
export const Settings: React.FC = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Password change functionality coming soon!');
  };

  return (
    <div className="page-container">
      <h1>⚙️ Settings</h1>
      
      <div className="settings-card">
        <h2>Change Password</h2>
        <form onSubmit={handleChangePassword} className="settings-form">
          <div className="form-group">
            <label>Current Password</label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-save">Update Password</button>
        </form>
      </div>

      <div className="settings-card">
        <h2>Preferences</h2>
        <div className="preference-item">
          <label>Email Notifications</label>
          <input type="checkbox" defaultChecked />
        </div>
        <div className="preference-item">
          <label>Project Updates</label>
          <input type="checkbox" defaultChecked />
        </div>
      </div>
    </div>
  );
};
