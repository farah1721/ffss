import React, { useState, useEffect } from 'react';
import { userDashboardService } from '../../services/api';
import './UserPages.css';

const UserProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    skills: [] as string[],
    website: '',
    linkedin: '',
    github: ''
  });

  const [editForm, setEditForm] = useState(profile);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    if (user) {
      const userProfile = {
        name: user.name || user.username || '',
        email: user.email || '',
        phone: '',
        location: '',
        bio: '',
        skills: [] as string[],
        website: '',
        linkedin: '',
        github: ''
      };
      setProfile(userProfile);
      setEditForm(userProfile);
    }
  }, [user]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditForm(profile);
  };

  const handleSave = async () => {
    try {
      await userDashboardService.updateProfile(editForm);
      setProfile(editForm);
      setIsEditing(false);
      const updatedUser = { ...user, name: editForm.name, email: editForm.email };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      window.dispatchEvent(new Event('userChanged'));
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleCancel = () => {
    setEditForm(profile);
    setIsEditing(false);
  };

  return (
    <div className="user-profile">
      <div className="page-header">
        <div>
          <h1>Profile Settings</h1>
          <p className="subtitle">Manage your account information</p>
        </div>
        {!isEditing && (
          <button className="btn-primary" onClick={handleEdit}>
            Edit Profile
          </button>
        )}
      </div>

      <div className="profile-container">
        <div className="profile-sidebar">
          <div className="profile-avatar-section">
            <div className="profile-avatar-large">
              <span className="avatar-text">{profile.name?.charAt(0).toUpperCase() || 'U'}</span>
            </div>
            <button className="btn-upload">Change Photo</button>
          </div>

          <div className="profile-stats-card">
            <h3>Account Stats</h3>
            <div className="profile-stat-item">
              <span className="stat-icon">📁</span>
              <div>
                <div className="stat-value">12</div>
                <div className="stat-label">Projects</div>
              </div>
            </div>
            <div className="profile-stat-item">
              <span className="stat-icon">⭐</span>
              <div>
                <div className="stat-value">4.9</div>
                <div className="stat-label">Rating</div>
              </div>
            </div>
            <div className="profile-stat-item">
              <span className="stat-icon">✅</span>
              <div>
                <div className="stat-value">98%</div>
                <div className="stat-label">Success Rate</div>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-main">
          {!isEditing ? (
            <>
              <div className="profile-section">
                <h2 className="section-title">Personal Information</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <label>Full Name</label>
                    <div className="info-value">{profile.name}</div>
                  </div>
                  <div className="info-item">
                    <label>Email Address</label>
                    <div className="info-value">{profile.email}</div>
                  </div>
                  <div className="info-item">
                    <label>Phone Number</label>
                    <div className="info-value">{profile.phone}</div>
                  </div>
                  <div className="info-item">
                    <label>Location</label>
                    <div className="info-value">{profile.location}</div>
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h2 className="section-title">About</h2>
                <p className="bio-text">{profile.bio}</p>
              </div>

              <div className="profile-section">
                <h2 className="section-title">Skills</h2>
                <div className="skills-list">
                  {profile.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="profile-section">
                <h2 className="section-title">Social Links</h2>
                <div className="social-links">
                  <div className="social-item">
                    <span className="social-icon">🌐</span>
                    <a href={`https://${profile.website}`} target="_blank" rel="noopener noreferrer">
                      {profile.website}
                    </a>
                  </div>
                  <div className="social-item">
                    <span className="social-icon">💼</span>
                    <a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer">
                      {profile.linkedin}
                    </a>
                  </div>
                  <div className="social-item">
                    <span className="social-icon">💻</span>
                    <a href={`https://${profile.github}`} target="_blank" rel="noopener noreferrer">
                      {profile.github}
                    </a>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="edit-form">
              <div className="profile-section">
                <h2 className="section-title">Edit Personal Information</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h2 className="section-title">About</h2>
                <div className="form-group">
                  <textarea
                    rows={4}
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  />
                </div>
              </div>

              <div className="profile-section">
                <h2 className="section-title">Social Links</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Website</label>
                    <input
                      type="text"
                      value={editForm.website}
                      onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>LinkedIn</label>
                    <input
                      type="text"
                      value={editForm.linkedin}
                      onChange={(e) => setEditForm({ ...editForm, linkedin: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>GitHub</label>
                    <input
                      type="text"
                      value={editForm.github}
                      onChange={(e) => setEditForm({ ...editForm, github: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button className="btn-primary" onClick={handleSave}>
                  Save Changes
                </button>
                <button className="btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
