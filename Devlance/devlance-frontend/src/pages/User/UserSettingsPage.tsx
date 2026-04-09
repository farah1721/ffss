import React from 'react';

const UserSettingsPage: React.FC = () => {
  return (
    <div className="user-page">
      <div className="page-header">
        <h1>⚙️ Settings</h1>
      </div>

      <div className="settings-section">
        <div className="setting-item">
          <h3>Account Settings</h3>
          <p>Update your email, password, and account details.</p>
          <button className="btn-setting">Manage Account</button>
        </div>
        <div className="setting-item">
          <h3>Notification Preferences</h3>
          <p>Choose how you want to receive notifications.</p>
          <button className="btn-setting">Configure Notifications</button>
        </div>
        <div className="setting-item">
          <h3>Privacy Settings</h3>
          <p>Control your privacy and data sharing preferences.</p>
          <button className="btn-setting">Privacy Options</button>
        </div>
        <div className="setting-item">
          <h3>Security</h3>
          <p>Manage your password and two-factor authentication.</p>
          <button className="btn-setting">Security Settings</button>
        </div>
      </div>
    </div>
  );
};

export default UserSettingsPage;
