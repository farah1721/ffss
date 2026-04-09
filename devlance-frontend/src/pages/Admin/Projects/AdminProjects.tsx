import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { projectService } from '../../../services/api';
import '../Admin.css';
import './AdminProjects.css';

interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  projectUrl?: string;
  technologies?: string;
  status: string;
  createdAt: string;
}

const AdminProjects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<number | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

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

    loadProjects();
  }, [navigate, location.pathname]);

  const loadProjects = async () => {
    console.log('🔄 Loading projects from backend...');
    try {
      setLoading(true);
      const response = await projectService.getAll();
      console.log('✅ API RESPONSE:', response.data);
      
      if (!response.data) {
        console.error('❌ Response data is undefined');
        setProjects([]);
        return;
      }
      
      const projectsWithStatus = response.data.map((project: any) => ({
        ...project,
        status: project.status === 'ACTIVE' ? 'Active' : 'Inactive'
      }));
      console.log('✅ Projects loaded:', projectsWithStatus.length);
      setProjects(projectsWithStatus);
    } catch (error: any) {
      console.error('❌ LOAD ERROR:', error);
      console.error('❌ Error details:', error.response?.data || error.message);
      alert('Failed to load projects. Please ensure backend is running on http://localhost:8080');
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (id: number) => {
    setProjectToDelete(id);
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    if (!projectToDelete) return;
    console.log('🗑️ Deleting project ID:', projectToDelete);
    try {
      await projectService.delete(projectToDelete);
      console.log('✅ Project deleted from backend');
      setProjects(prev => prev.filter(p => p.id !== projectToDelete));
      console.log('✅ Project removed from UI');
      setShowDeleteConfirm(false);
      setProjectToDelete(null);
    } catch (error: any) {
      console.error('❌ DELETE ERROR:', error);
      console.error('❌ Error details:', error.response?.data || error.message);
      alert('Failed to delete project.');
    }
  };

  const handleToggleStatus = async (project: Project) => {
    const newStatus = project.status === 'Active' ? 'Inactive' : 'Active';
    console.log(`🔄 Toggling status for project ${project.id}: ${project.status} → ${newStatus}`);
    try {
      await projectService.updateStatus(project.id, newStatus);
      console.log('✅ Status updated in backend');
      setProjects(prev => prev.map(p => p.id === project.id ? { ...p, status: newStatus } : p));
      console.log('✅ Status updated in UI');
    } catch (error: any) {
      console.error('❌ STATUS UPDATE ERROR:', error);
      console.error('❌ Error details:', error.response?.data || error.message);
      alert('Failed to update project status.');
    }
  };

  const getStatusBadgeClass = (status: string) => {
    return status === 'Active' ? 'badge-active' : 'badge-inactive';
  };

  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status === 'Active').length;
  const inactiveProjects = projects.filter(p => p.status === 'Inactive').length;

  if (loading) {
    return (
      <>
        {/* Header */}
        <div className="projects-header">
          <div className="projects-header-content">
            <h1>Projects Management</h1>
            <p className="projects-subtitle">Monitor and manage user-created projects</p>
          </div>
          <div style={{ 
            padding: '0.75rem 1.25rem', 
            background: 'rgba(200, 29, 58, 0.1)', 
            borderRadius: '8px',
            fontSize: '0.875rem',
            color: '#C81D3A',
            fontWeight: 500
          }}>
            ℹ️ Projects are created by users
          </div>
        </div>

        {/* Stats Skeleton */}
        <div className="projects-stats">
          {[1, 2, 3].map(i => (
            <div key={i} className="stat-card skeleton">
              <div className="skeleton-text"></div>
              <div className="skeleton-number"></div>
            </div>
          ))}
        </div>

        {/* Project Cards Skeleton */}
        <div className="projects-grid">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="project-card skeleton-card">
              <div className="skeleton-image"></div>
              <div className="skeleton-content">
                <div className="skeleton-title"></div>
                <div className="skeleton-line"></div>
                <div className="skeleton-line short"></div>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      {/* Professional Header Section */}
      <div className="projects-header">
        <div className="projects-header-content">
          <h1>Projects Management</h1>
          <p className="projects-subtitle">Monitor and manage user-created projects</p>
        </div>
        <div style={{ 
          padding: '0.75rem 1.25rem', 
          background: 'rgba(200, 29, 58, 0.1)', 
          borderRadius: '8px',
          fontSize: '0.875rem',
          color: '#C81D3A',
          fontWeight: 500
        }}>
          ℹ️ Projects are created by users
        </div>
      </div>

      {/* Stats Section */}
      <div className="projects-stats">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(200, 29, 58, 0.1)' }}>
            <span style={{ color: '#C81D3A' }}>📊</span>
          </div>
          <div className="stat-content">
            <div className="stat-number">{totalProjects}</div>
            <div className="stat-label">Total Projects</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(0, 200, 83, 0.1)' }}>
            <span style={{ color: '#00c853' }}>✅</span>
          </div>
          <div className="stat-content">
            <div className="stat-number">{activeProjects}</div>
            <div className="stat-label">Active Projects</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(128, 128, 128, 0.1)' }}>
            <span style={{ color: '#808080' }}>⏸️</span>
          </div>
          <div className="stat-content">
            <div className="stat-number">{inactiveProjects}</div>
            <div className="stat-label">Inactive Projects</div>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {projects.length > 0 ? (
          projects.map((project) => (
            <div key={project.id} className="project-card">
              {/* Project Image or Placeholder */}
              <div className="project-card-image">
                {project.imageUrl ? (
                  <img src={project.imageUrl} alt={project.title} />
                ) : (
                  <div className="project-placeholder">
                    <span className="placeholder-icon">📁</span>
                  </div>
                )}
                <div className="project-card-overlay">
                  <span className={`status-badge ${project.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                    {project.status === 'Active' ? '● Active' : '● Inactive'}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="project-card-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                {/* Technologies Tags */}
                {project.technologies && (
                  <div className="project-tags">
                    {project.technologies.split(',').map((tech, index) => (
                      <span key={index} className="tech-tag">
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                )}

                {/* Project Footer */}
                <div className="project-card-footer">
                  <span className="project-date">
                    📅 {new Date(project.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="project-actions">
                  <button
                    className={`action-btn ${project.status === 'Active' ? 'deactivate-btn' : 'activate-btn'}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleStatus(project);
                    }}
                    title={project.status === 'Active' ? 'Deactivate' : 'Activate'}
                  >
                    <span className="action-icon">{project.status === 'Active' ? '🚫' : '✅'}</span>
                    <span className="action-text">{project.status === 'Active' ? 'Deactivate' : 'Activate'}</span>
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteClick(project.id);
                    }}
                    title="Delete Project"
                  >
                    <span className="action-icon">🗑️</span>
                    <span className="action-text">Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state-modern">
            <div className="empty-icon">📁</div>
            <h3>No projects available</h3>
            <p>Projects are created by users and will appear here</p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div className="modal-content modal-small" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Confirm Delete</h2>
              <button className="modal-close" onClick={() => setShowDeleteConfirm(false)}>
                ✕
              </button>
            </div>

            <p style={{ marginBottom: '1.5rem', color: '#6E5A60' }}>
              Are you sure you want to delete this project? This action cannot be undone.
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                className="btn"
                onClick={() => setShowDeleteConfirm(false)}
                style={{ flex: 1, background: '#E9DDE2', color: '#2B0F14' }}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={handleDeleteConfirm}
                style={{ flex: 1, background: '#F44336' }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminProjects;