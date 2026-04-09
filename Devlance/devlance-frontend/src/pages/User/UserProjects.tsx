import React, { useState } from 'react';
import './UserPages.css';

interface Project {
  id: number;
  title: string;
  description: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'ON_HOLD';
  progress: number;
  budget: number;
  deadline: string;
  client: string;
}

const UserProjects: React.FC = () => {
  const [projects] = useState<Project[]>([
    {
      id: 1,
      title: 'E-commerce Website Development',
      description: 'Full-stack e-commerce platform with payment integration',
      status: 'IN_PROGRESS',
      progress: 75,
      budget: 5000,
      deadline: '2024-02-15',
      client: 'TechCorp Inc.'
    },
    {
      id: 2,
      title: 'Mobile App UI/UX Design',
      description: 'Modern mobile app design for iOS and Android',
      status: 'IN_PROGRESS',
      progress: 45,
      budget: 3000,
      deadline: '2024-02-20',
      client: 'StartupXYZ'
    },
    {
      id: 3,
      title: 'Logo & Brand Identity',
      description: 'Complete brand identity package including logo design',
      status: 'COMPLETED',
      progress: 100,
      budget: 1500,
      deadline: '2024-01-30',
      client: 'Creative Agency'
    },
    {
      id: 4,
      title: 'WordPress Website',
      description: 'Custom WordPress theme development',
      status: 'PENDING',
      progress: 10,
      budget: 2000,
      deadline: '2024-03-01',
      client: 'Local Business'
    },
    {
      id: 5,
      title: 'SEO Optimization',
      description: 'Complete SEO audit and optimization',
      status: 'ON_HOLD',
      progress: 30,
      budget: 800,
      deadline: '2024-02-25',
      client: 'Marketing Pro'
    }
  ]);

  const getStatusBadge = (status: string) => {
    const badges: any = {
      PENDING: { class: 'status-pending', text: 'Pending' },
      IN_PROGRESS: { class: 'status-progress', text: 'In Progress' },
      COMPLETED: { class: 'status-completed', text: 'Completed' },
      ON_HOLD: { class: 'status-hold', text: 'On Hold' }
    };
    return badges[status] || badges.PENDING;
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 75) return '#4CAF50';
    if (progress >= 50) return '#2196F3';
    if (progress >= 25) return '#FF9800';
    return '#F44336';
  };

  return (
    <div className="user-projects">
      <div className="page-header">
        <div>
          <h1>My Projects</h1>
          <p className="subtitle">Manage and track all your projects</p>
        </div>
        <button className="btn-primary">+ New Project</button>
      </div>

      <div className="projects-stats">
        <div className="mini-stat">
          <span className="mini-stat-value">{projects.length}</span>
          <span className="mini-stat-label">Total</span>
        </div>
        <div className="mini-stat">
          <span className="mini-stat-value">{projects.filter(p => p.status === 'IN_PROGRESS').length}</span>
          <span className="mini-stat-label">Active</span>
        </div>
        <div className="mini-stat">
          <span className="mini-stat-value">{projects.filter(p => p.status === 'COMPLETED').length}</span>
          <span className="mini-stat-label">Completed</span>
        </div>
        <div className="mini-stat">
          <span className="mini-stat-value">{projects.filter(p => p.status === 'PENDING').length}</span>
          <span className="mini-stat-label">Pending</span>
        </div>
      </div>

      {projects.length > 0 ? (
        <div className="projects-list">
          {projects.map(project => {
            const badge = getStatusBadge(project.status);
            return (
              <div key={project.id} className="project-card-modern">
                <div className="project-card-header">
                  <div>
                    <h3>{project.title}</h3>
                    <p className="project-client">Client: {project.client}</p>
                  </div>
                  <span className={`status-badge ${badge.class}`}>{badge.text}</span>
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-progress">
                  <div className="progress-header">
                    <span className="progress-label">Progress</span>
                    <span className="progress-value">{project.progress}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar-fill" 
                      style={{ 
                        width: `${project.progress}%`,
                        backgroundColor: getProgressColor(project.progress)
                      }}
                    />
                  </div>
                </div>

                <div className="project-footer">
                  <div className="project-info">
                    <div className="info-item">
                      <span className="info-icon">💰</span>
                      <span className="info-text">${project.budget.toLocaleString()}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-icon">📅</span>
                      <span className="info-text">{new Date(project.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <button className="btn-view">View Details</button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">📁</div>
          <h3>No projects yet</h3>
          <p>Start by creating your first project</p>
          <button className="btn-primary">Create Project</button>
        </div>
      )}
    </div>
  );
};

export default UserProjects;
