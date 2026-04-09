import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectService } from '../../../services/api';
import './ClientProjects.css';

interface Project {
  id: number;
  title: string;
  description: string;
  budget: number;
  status: string;
  progress?: number;
  developerId?: number;
  technologies?: string;
  createdAt: string;
}

const ClientProjects: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const response = await projectService.getAll();
      const clientProjects = response.data.filter((p: any) => p.clientId === user.id);
      setProjects(clientProjects);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'ONGOING': return 'status-progress';
      case 'COMPLETED': return 'status-completed';
      case 'PENDING': return 'status-pending';
      default: return '';
    }
  };

  const formatStatus = (status: string) => {
    if (status === 'ONGOING') return 'In Progress';
    return status?.charAt(0) + status?.slice(1).toLowerCase();
  };

  if (loading) return <div className="loading">Loading projects...</div>;

  return (
    <div className="client-projects">
      <div className="page-header">
        <div>
          <h1>My Projects</h1>
          <p>Manage your projects and track progress</p>
        </div>
        <button className="btn-create" onClick={() => navigate('/client/projects/create')}>
          + Post New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📁</div>
          <h3>You don't have any projects yet</h3>
          <p>Start by posting your first project</p>
          <button className="btn-primary" onClick={() => navigate('/client/projects/create')}>
            Post Your First Project
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="card-header">
                <h3>{project.title}</h3>
                <span className={`status-badge ${getStatusClass(project.status)}`}>
                  {formatStatus(project.status)}
                </span>
              </div>
              
              <p className="project-description">
                {project.description.length > 120
                  ? `${project.description.substring(0, 120)}...`
                  : project.description}
              </p>

              {project.technologies && (
                <div className="tech-tags">
                  {project.technologies.split(',').slice(0, 3).map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech.trim()}</span>
                  ))}
                </div>
              )}

              <div className="project-details">
                <div className="detail-item">
                  <span className="detail-icon">💰</span>
                  <span>${project.budget?.toLocaleString()}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">👤</span>
                  <span>{project.developerId ? 'Assigned' : 'Not Assigned'}</span>
                </div>
              </div>

              {project.progress !== undefined && (
                <div className="progress-section">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                  </div>
                  <span className="progress-text">{project.progress}%</span>
                </div>
              )}

              <button
                className="btn-view-details"
                onClick={() => navigate(`/client/projects/${project.id}`)}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientProjects;
