import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RoleSelection.css';

const RoleSelection: React.FC = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const selectRole = (role: 'client' | 'developer') => {
    localStorage.setItem('selectedRole', role);
    navigate(`/${role}/dashboard`);
  };

  return (
    <div className="role-selection-page">
      <div className="role-selection-container">
        <div className="role-header">
          <h1>Welcome, {user.name || user.username}!</h1>
          <p>Choose how you want to continue</p>
        </div>

        <div className="role-cards">
          <div className="role-card" onClick={() => selectRole('client')}>
            <div className="role-icon">💼</div>
            <h2>Continue as Client</h2>
            <p>Post projects and hire developers</p>
            <ul className="role-features">
              <li>✓ Post projects</li>
              <li>✓ Hire developers</li>
              <li>✓ Track progress</li>
              <li>✓ Manage payments</li>
            </ul>
            <button className="role-btn">Enter Client Portal</button>
          </div>

          <div className="role-card" onClick={() => selectRole('developer')}>
            <div className="role-icon">💻</div>
            <h2>Continue as Developer</h2>
            <p>Browse projects and earn money</p>
            <ul className="role-features">
              <li>✓ Browse projects</li>
              <li>✓ Apply for jobs</li>
              <li>✓ Work on projects</li>
              <li>✓ Track earnings</li>
            </ul>
            <button className="role-btn">Enter Developer Portal</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
