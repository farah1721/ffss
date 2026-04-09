import React, { useState } from 'react';
import './DeveloperDashboard.css';

const DeveloperDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    activeJobs: 3,
    completedJobs: 15,
    totalEarnings: 12450,
    pendingApplications: 5
  });

  const [activeProjects, setActiveProjects] = useState([
    { id: 1, title: 'E-commerce Website', client: 'Tech Corp', deadline: '2024-02-15', progress: 75, payment: 2500 },
    { id: 2, title: 'Mobile App Development', client: 'StartupXYZ', deadline: '2024-02-20', progress: 45, payment: 5000 },
    { id: 3, title: 'SEO Optimization', client: 'Marketing Pro', deadline: '2024-02-10', progress: 90, payment: 1200 },
  ]);

  const [availableProjects, setAvailableProjects] = useState([
    { id: 4, title: 'Logo Design', budget: '$500', skills: ['Design', 'Illustrator'], posted: '2 hours ago' },
    { id: 5, title: 'WordPress Plugin', budget: '$800', skills: ['PHP', 'WordPress'], posted: '5 hours ago' },
    { id: 6, title: 'React Dashboard', budget: '$1500', skills: ['React', 'TypeScript'], posted: '1 day ago' },
  ]);

  return (
    <div className="developer-dashboard">
      <div className="dashboard-header">
        <h1>Dashboard Overview</h1>
        <p>Track your work and find new opportunities</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <h3>Active Jobs</h3>
            <p className="stat-value">{stats.activeJobs}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed</h3>
            <p className="stat-value">{stats.completedJobs}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Earnings</h3>
            <p className="stat-value">${stats.totalEarnings.toLocaleString()}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <h3>Pending Apps</h3>
            <p className="stat-value">{stats.pendingApplications}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="active-projects-section">
          <div className="section-header">
            <h2>Active Projects</h2>
          </div>

          <div className="projects-list">
            {activeProjects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <span className="project-payment">${project.payment}</span>
                </div>
                <p className="project-client">Client: {project.client}</p>
                <p className="project-deadline">Deadline: {project.deadline}</p>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                  </div>
                  <span className="progress-text">{project.progress}%</span>
                </div>
                <button className="btn-continue">Continue Work</button>
              </div>
            ))}
          </div>
        </div>

        <div className="available-projects-section">
          <div className="section-header">
            <h2>Available Projects</h2>
          </div>

          <div className="available-list">
            {availableProjects.map((project) => (
              <div key={project.id} className="available-card">
                <h3>{project.title}</h3>
                <p className="project-budget">{project.budget}</p>
                <div className="project-skills">
                  {project.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
                <p className="project-posted">{project.posted}</p>
                <button className="btn-apply">Apply Now</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperDashboard;
