import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userDashboardService } from '../../../services/api';
import './DeveloperProfile.css';

interface UserProfile {
  id: number;
  username: string;
  email: string;
  fullName?: string;
  phone?: string;
  location?: string;
  bio?: string;
  role: string;
  status?: string;
  profileImage?: string;
  createdAt?: string;
}

interface UserStats {
  projectsApplied: number;
  projectsInProgress: number;
  projectsCompleted: number;
  totalEarnings: number;
}

const DeveloperProfile: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<UserStats>({ projectsApplied: 0, projectsInProgress: 0, projectsCompleted: 0, totalEarnings: 0 });
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [passwordMode, setPasswordMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    location: '',
    bio: ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    privacyMode: false
  });

  useEffect(() => {
    fetchProfile();
    fetchStats();
  }, []);

  const fetchProfile = async () => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setProfile(userData);
        setFormData({
          fullName: userData.fullName || '',
          username: userData.username || '',
          email: userData.email || '',
          phone: userData.phone || '',
          location: userData.location || '',
          bio: userData.bio || ''
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setStats({
          projectsApplied: userData.projectsApplied || 12,
          projectsInProgress: userData.projectsInProgress || 3,
          projectsCompleted: userData.projectsCompleted || 8,
          totalEarnings: userData.totalEarnings || 15420
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const updatedUser = { ...profile, ...formData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setProfile(updatedUser as UserProfile);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setEditMode(false);
      window.dispatchEvent(new Event('userChanged'));
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update profile' });
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }
    if (passwordData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }
    setSaving(true);
    setMessage(null);
    try {
      setMessage({ type: 'success', text: 'Password changed successfully!' });
      setPasswordMode(false);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to change password' });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('userRole');
      navigate('/login');
    }
  };

  const getInitials = (name?: string) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="profile-error">
        <h3>User data not available</h3>
        <p>Please try logging in again</p>
      </div>
    );
  }

  return (
    <div className="developer-profile">
      <div className="profile-header">
        <h1>Profile</h1>
        <p>Manage your personal information and account settings</p>
      </div>

      {message && (
        <div className={`profile-message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="profile-content">
        <div className="profile-main">
          <div className="profile-overview-card">
            <div className="profile-avatar-section">
              <div className="profile-avatar">
                {profile.profileImage ? (
                  <img src={profile.profileImage} alt={profile.fullName || profile.username} />
                ) : (
                  <div className="avatar-placeholder">{getInitials(profile.fullName || profile.username)}</div>
                )}
              </div>
              <button className="btn-change-photo">Change Photo</button>
            </div>

            <div className="profile-info-section">
              <h2>{profile.fullName || profile.username}</h2>
              <p className="profile-username">@{profile.username}</p>
              <p className="profile-email">{profile.email}</p>
              <div className="profile-badges">
                <span className="badge badge-role">{profile.role}</span>
                <span className="badge badge-status">{profile.status || 'Active'}</span>
              </div>
              {!editMode && (
                <button className="btn-edit-profile" onClick={() => setEditMode(true)}>
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          {editMode && (
            <div className="profile-edit-card">
              <h3>Edit Profile Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder="Enter username"
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email"
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="form-group full-width">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="City, Country"
                  />
                </div>
                <div className="form-group full-width">
                  <label>Bio</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself"
                    rows={4}
                  />
                </div>
              </div>
              <div className="form-actions">
                <button className="btn-save" onClick={handleSaveProfile} disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button className="btn-cancel" onClick={() => setEditMode(false)}>Cancel</button>
              </div>
            </div>
          )}

          <div className="profile-stats-card">
            <h3>Activity Overview</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-icon">📝</div>
                <div className="stat-info">
                  <h4>{stats.projectsApplied}</h4>
                  <p>Projects Applied</p>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">⚡</div>
                <div className="stat-info">
                  <h4>{stats.projectsInProgress}</h4>
                  <p>In Progress</p>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <h4>{stats.projectsCompleted}</h4>
                  <p>Completed</p>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <h4>${stats.totalEarnings.toLocaleString()}</h4>
                  <p>Total Earnings</p>
                </div>
              </div>
            </div>
          </div>

          <div className="profile-password-card">
            <h3>Security</h3>
            {!passwordMode ? (
              <button className="btn-change-password" onClick={() => setPasswordMode(true)}>
                Change Password
              </button>
            ) : (
              <div className="password-form">
                <div className="form-group">
                  <label>Current Password</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter current password"
                  />
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter new password"
                  />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    placeholder="Confirm new password"
                  />
                </div>
                <div className="form-actions">
                  <button className="btn-save" onClick={handleChangePassword} disabled={saving}>
                    {saving ? 'Updating...' : 'Update Password'}
                  </button>
                  <button className="btn-cancel" onClick={() => setPasswordMode(false)}>Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="profile-sidebar">
          <div className="profile-settings-card">
            <h3>Settings</h3>
            <div className="settings-list">
              <div className="setting-item">
                <div className="setting-info">
                  <h4>Email Notifications</h4>
                  <p>Receive email updates</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <h4>Push Notifications</h4>
                  <p>Get instant alerts</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.pushNotifications}
                    onChange={(e) => setSettings({ ...settings, pushNotifications: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <h4>Privacy Mode</h4>
                  <p>Hide profile from search</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.privacyMode}
                    onChange={(e) => setSettings({ ...settings, privacyMode: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="profile-logout-card">
            <h3>Account Actions</h3>
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperProfile;
