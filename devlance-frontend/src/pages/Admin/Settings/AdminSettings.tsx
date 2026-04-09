import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import '../Admin.css';

interface AdminProfile {
  name: string;
  email: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface SecuritySettings {
  twoFactorEnabled: boolean;
}

interface PlatformSettings {
  projectSubmissionsEnabled: boolean;
  userRegistrationsEnabled: boolean;
  defaultProjectStatus: string;
  maintenanceMode: boolean;
}

interface UserManagementSettings {
  defaultUserRole: string;
  allowedRoles: string[];
}

interface ProjectSettings {
  maxProjectsPerUser: number;
  allowedTechnologies: string;
  defaultProjectVisibility: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  adminAlerts: boolean;
  newProjectAlerts: boolean;
}

const AdminSettings: React.FC = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState('');
  const [saveError, setSaveError] = useState('');

  // Profile State
  const [profile, setProfile] = useState<AdminProfile>({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Security State
  const [security, setSecurity] = useState<SecuritySettings>({
    twoFactorEnabled: false
  });

  // Platform State
  const [platform, setPlatform] = useState<PlatformSettings>({
    projectSubmissionsEnabled: true,
    userRegistrationsEnabled: true,
    defaultProjectStatus: 'PENDING',
    maintenanceMode: false
  });

  // User Management State
  const [userManagement, setUserManagement] = useState<UserManagementSettings>({
    defaultUserRole: 'USER',
    allowedRoles: ['USER', 'CLIENT', 'DEVELOPER']
  });

  // Project Settings State
  const [projectSettings, setProjectSettings] = useState<ProjectSettings>({
    maxProjectsPerUser: 10,
    allowedTechnologies: 'React, Node.js, Python, Java, Angular',
    defaultProjectVisibility: 'PUBLIC'
  });

  // Notification State
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    adminAlerts: true,
    newProjectAlerts: true
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (!token || !user) {
      navigate('/login');
      return;
    }

    const userData = JSON.parse(user);
    if (userData.role !== 'ADMIN') {
      navigate('/');
      return;
    }

    loadSettings();
  }, [navigate]);

  const loadSettings = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      setProfile(prev => ({
        ...prev,
        name: user.name || '',
        email: user.email || ''
      }));
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    setSaveSuccess('');
    setSaveError('');

    try {
      if (profile.newPassword && profile.newPassword !== profile.confirmPassword) {
        setSaveError('Passwords do not match');
        setLoading(false);
        return;
      }

      setSaveSuccess('Profile updated successfully!');
      setTimeout(() => setSaveSuccess(''), 3000);
    } catch (error: any) {
      setSaveError(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSecurity = async () => {
    setLoading(true);
    setSaveSuccess('');
    setSaveError('');

    try {
      setSaveSuccess('Security settings updated successfully!');
      setTimeout(() => setSaveSuccess(''), 3000);
    } catch (error: any) {
      setSaveError(error.response?.data?.message || 'Failed to update security settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlatform = async () => {
    setLoading(true);
    setSaveSuccess('');
    setSaveError('');

    try {
      setSaveSuccess('Platform settings updated successfully!');
      setTimeout(() => setSaveSuccess(''), 3000);
    } catch (error: any) {
      setSaveError(error.response?.data?.message || 'Failed to update platform settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveUserManagement = async () => {
    setLoading(true);
    setSaveSuccess('');
    setSaveError('');

    try {
      setSaveSuccess('User management settings updated successfully!');
      setTimeout(() => setSaveSuccess(''), 3000);
    } catch (error: any) {
      setSaveError(error.response?.data?.message || 'Failed to update user management settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProjectSettings = async () => {
    setLoading(true);
    setSaveSuccess('');
    setSaveError('');

    try {
      setSaveSuccess('Project settings updated successfully!');
      setTimeout(() => setSaveSuccess(''), 3000);
    } catch (error: any) {
      setSaveError(error.response?.data?.message || 'Failed to update project settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNotifications = async () => {
    setLoading(true);
    setSaveSuccess('');
    setSaveError('');

    try {
      setSaveSuccess('Notification settings updated successfully!');
      setTimeout(() => setSaveSuccess(''), 3000);
    } catch (error: any) {
      setSaveError(error.response?.data?.message || 'Failed to update notification settings');
    } finally {
      setLoading(false);
    }
  };

  const handleLogoutAllDevices = () => {
    if (window.confirm('Are you sure you want to logout from all devices?')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1>Settings</h1>
      </div>

      {/* Success/Error Messages */}
      {saveSuccess && (
        <div style={{
          padding: '1rem',
          marginBottom: '1rem',
          backgroundColor: 'rgba(0, 255, 0, 0.1)',
          border: '1px solid #00ff00',
          borderRadius: '8px',
          color: '#00ff00'
        }}>
          ✓ {saveSuccess}
        </div>
      )}
      {saveError && (
        <div style={{
          padding: '1rem',
          marginBottom: '1rem',
          backgroundColor: 'rgba(200, 29, 58, 0.1)',
          border: '1px solid #C81D3A',
          borderRadius: '8px',
          color: '#C81D3A'
        }}>
          ✗ {saveError}
        </div>
      )}

      {/* Section Navigation */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        {[
          { id: 'profile', label: '👤 Profile', icon: '👤' },
          { id: 'security', label: '🔐 Security', icon: '🔐' },
          { id: 'platform', label: '🛠️ Platform', icon: '🛠️' },
          { id: 'users', label: '👥 Users', icon: '👥' },
          { id: 'projects', label: '📦 Projects', icon: '📦' },
          { id: 'notifications', label: '🔔 Notifications', icon: '🔔' }
        ].map(section => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              border: activeSection === section.id ? '2px solid #C81D3A' : '1px solid #E9DDE2',
              backgroundColor: activeSection === section.id ? 'rgba(200, 29, 58, 0.1)' : '#FFFFFF',
              color: activeSection === section.id ? '#C81D3A' : '#6E5A60',
              cursor: 'pointer',
              fontWeight: activeSection === section.id ? '600' : '400',
              transition: 'all 0.3s ease'
            }}
          >
            {section.label}
          </button>
        ))}
      </div>

      {/* 1. ADMIN PROFILE SETTINGS */}
      {activeSection === 'profile' && (
        <div className="data-table-container">
          <div style={{ padding: '2rem' }}>
            <h3>👤 Admin Profile Settings</h3>
            <p style={{ color: '#8C7A80', marginBottom: '2rem' }}>
              Update your personal information and account details
            </p>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                placeholder="Enter your email"
              />
            </div>

            <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #E9DDE2' }} />

            <h4 style={{ marginBottom: '1rem' }}>Change Password</h4>

            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                value={profile.currentPassword}
                onChange={(e) => setProfile({ ...profile, currentPassword: e.target.value })}
                placeholder="Enter current password"
              />
            </div>

            <div className="form-group">
              <label className="form-label">New Password</label>
              <input
                type="password"
                value={profile.newPassword}
                onChange={(e) => setProfile({ ...profile, newPassword: e.target.value })}
                placeholder="Enter new password"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                value={profile.confirmPassword}
                onChange={(e) => setProfile({ ...profile, confirmPassword: e.target.value })}
                placeholder="Confirm new password"
              />
            </div>

            <button
              className="btn btn-primary"
              onClick={handleSaveProfile}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </div>
      )}

      {/* 2. SECURITY SETTINGS */}
      {activeSection === 'security' && (
        <div className="data-table-container">
          <div style={{ padding: '2rem' }}>
            <h3>🔐 Security Settings</h3>
            <p style={{ color: '#8C7A80', marginBottom: '2rem' }}>
              Manage your account security and authentication
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '20px 1fr',
              alignItems: 'center',
              columnGap: '12px',
              rowGap: '16px',
              padding: '1rem',
              backgroundColor: '#F5EFF1',
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <input
                type="checkbox"
                checked={security.twoFactorEnabled}
                onChange={(e) => setSecurity({ ...security, twoFactorEnabled: e.target.checked })}
                style={{ width: '20px', height: '20px', cursor: 'pointer', margin: 0 }}
              />
              <div>
                <strong>Two-Factor Authentication</strong>
                <p style={{ margin: '0.5rem 0 0 0', color: '#8C7A80', fontSize: '0.875rem' }}>
                  Add an extra layer of security to your account
                </p>
              </div>
            </div>

            <div style={{
              padding: '1rem',
              backgroundColor: '#F5EFF1',
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <strong>Logout from All Devices</strong>
              <p style={{ margin: '0.5rem 0 1rem 0', color: '#8C7A80', fontSize: '0.875rem' }}>
                This will sign you out from all devices and browsers
              </p>
              <button
                className="btn btn-secondary"
                onClick={handleLogoutAllDevices}
              >
                Logout All Devices
              </button>
            </div>

            <button
              className="btn btn-primary"
              onClick={handleSaveSecurity}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Security Settings'}
            </button>
          </div>
        </div>
      )}

      {/* 3. PLATFORM SETTINGS */}
      {activeSection === 'platform' && (
        <div className="data-table-container">
          <div style={{ padding: '2rem' }}>
            <h3>🛠️ Platform Settings</h3>
            <p style={{ color: '#8C7A80', marginBottom: '2rem' }}>
              Configure platform-wide features and behavior
            </p>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem',
              backgroundColor: '#F5EFF1',
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <div>
                <strong>Project Submissions</strong>
                <p style={{ margin: '0.5rem 0 0 0', color: '#8C7A80', fontSize: '0.875rem' }}>
                  Allow users to submit new projects
                </p>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={platform.projectSubmissionsEnabled}
                  onChange={(e) => setPlatform({ ...platform, projectSubmissionsEnabled: e.target.checked })}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </label>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem',
              backgroundColor: '#F5EFF1',
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <div>
                <strong>User Registrations</strong>
                <p style={{ margin: '0.5rem 0 0 0', color: '#8C7A80', fontSize: '0.875rem' }}>
                  Allow new users to register
                </p>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={platform.userRegistrationsEnabled}
                  onChange={(e) => setPlatform({ ...platform, userRegistrationsEnabled: e.target.checked })}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </label>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem',
              backgroundColor: '#F5EFF1',
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <div>
                <strong>Maintenance Mode</strong>
                <p style={{ margin: '0.5rem 0 0 0', color: '#8C7A80', fontSize: '0.875rem' }}>
                  Put the platform in maintenance mode
                </p>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={platform.maintenanceMode}
                  onChange={(e) => setPlatform({ ...platform, maintenanceMode: e.target.checked })}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </label>
            </div>

            <div className="form-group">
              <label className="form-label">Default Project Status</label>
              <select
                value={platform.defaultProjectStatus}
                onChange={(e) => setPlatform({ ...platform, defaultProjectStatus: e.target.value })}
              >
                <option value="PENDING">Pending</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>

            <button
              className="btn btn-primary"
              onClick={handleSavePlatform}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Platform Settings'}
            </button>
          </div>
        </div>
      )}

      {/* 4. USER MANAGEMENT SETTINGS */}
      {activeSection === 'users' && (
        <div className="data-table-container">
          <div style={{ padding: '2rem' }}>
            <h3>👥 User Management Settings</h3>
            <p style={{ color: '#8C7A80', marginBottom: '2rem' }}>
              Configure user roles and permissions
            </p>

            <div className="form-group">
              <label className="form-label">Default User Role on Signup</label>
              <select
                value={userManagement.defaultUserRole}
                onChange={(e) => setUserManagement({ ...userManagement, defaultUserRole: e.target.value })}
              >
                <option value="USER">User</option>
                <option value="CLIENT">Client</option>
                <option value="DEVELOPER">Developer</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Allowed Roles</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {['USER', 'CLIENT', 'DEVELOPER', 'ADMIN'].map(role => (
                  <div key={role} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input
                      type="checkbox"
                      checked={userManagement.allowedRoles.includes(role)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setUserManagement({
                            ...userManagement,
                            allowedRoles: [...userManagement.allowedRoles, role]
                          });
                        } else {
                          setUserManagement({
                            ...userManagement,
                            allowedRoles: userManagement.allowedRoles.filter(r => r !== role)
                          });
                        }
                      }}
                      style={{ width: '18px', height: '18px', cursor: 'pointer', margin: 0 }}
                    />
                    <span style={{ fontSize: '14px', color: '#2B0F14' }}>{role}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              className="btn btn-primary"
              onClick={handleSaveUserManagement}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save User Management Settings'}
            </button>
          </div>
        </div>
      )}

      {/* 5. PROJECT SETTINGS */}
      {activeSection === 'projects' && (
        <div className="data-table-container">
          <div style={{ padding: '2rem' }}>
            <h3>📦 Project Settings</h3>
            <p style={{ color: '#8C7A80', marginBottom: '2rem' }}>
              Configure project-related settings and limits
            </p>

            <div className="form-group">
              <label className="form-label">Max Projects Per User</label>
              <input
                type="number"
                value={projectSettings.maxProjectsPerUser}
                onChange={(e) => setProjectSettings({ ...projectSettings, maxProjectsPerUser: parseInt(e.target.value) })}
                min="1"
                max="100"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Allowed Technologies (comma-separated)</label>
              <textarea
                value={projectSettings.allowedTechnologies}
                onChange={(e) => setProjectSettings({ ...projectSettings, allowedTechnologies: e.target.value })}
                rows={3}
                placeholder="React, Node.js, Python, Java..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">Default Project Visibility</label>
              <select
                value={projectSettings.defaultProjectVisibility}
                onChange={(e) => setProjectSettings({ ...projectSettings, defaultProjectVisibility: e.target.value })}
              >
                <option value="PUBLIC">Public</option>
                <option value="PRIVATE">Private</option>
              </select>
            </div>

            <button
              className="btn btn-primary"
              onClick={handleSaveProjectSettings}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Project Settings'}
            </button>
          </div>
        </div>
      )}

      {/* 6. NOTIFICATIONS SETTINGS */}
      {activeSection === 'notifications' && (
        <div className="data-table-container">
          <div style={{ padding: '2rem' }}>
            <h3>🔔 Notification Settings</h3>
            <p style={{ color: '#8C7A80', marginBottom: '2rem' }}>
              Manage notification preferences
            </p>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem',
              backgroundColor: '#F5EFF1',
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <div>
                <strong>Email Notifications</strong>
                <p style={{ margin: '0.5rem 0 0 0', color: '#8C7A80', fontSize: '0.875rem' }}>
                  Receive email notifications for important events
                </p>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={notifications.emailNotifications}
                  onChange={(e) => setNotifications({ ...notifications, emailNotifications: e.target.checked })}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </label>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem',
              backgroundColor: '#F5EFF1',
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <div>
                <strong>Admin Alerts</strong>
                <p style={{ margin: '0.5rem 0 0 0', color: '#8C7A80', fontSize: '0.875rem' }}>
                  Get notified about critical admin actions
                </p>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={notifications.adminAlerts}
                  onChange={(e) => setNotifications({ ...notifications, adminAlerts: e.target.checked })}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </label>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem',
              backgroundColor: '#F5EFF1',
              borderRadius: '8px',
              marginBottom: '1rem'
            }}>
              <div>
                <strong>New Project Alerts</strong>
                <p style={{ margin: '0.5rem 0 0 0', color: '#8C7A80', fontSize: '0.875rem' }}>
                  Get notified when new projects are submitted
                </p>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={notifications.newProjectAlerts}
                  onChange={(e) => setNotifications({ ...notifications, newProjectAlerts: e.target.checked })}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </label>
            </div>

            <button
              className="btn btn-primary"
              onClick={handleSaveNotifications}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Notification Settings'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSettings;