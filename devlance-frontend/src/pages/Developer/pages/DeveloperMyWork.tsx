import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectService } from '../../../services/api';
import './DeveloperMyWork.css';

interface Project {
  id: number;
  title: string;
  description: string;
  budget: number;
  status: string;
  progress: number;
  duration: string;
  startDate: string;
  deadline?: string;
  clientName?: string;
  developerId?: number;
}

const DeveloperMyWork: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingProgress, setUpdatingProgress] = useState<number | null>(null);
  const [progressValue, setProgressValue] = useState<number>(0);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    fetchMyWork();
  }, []);

  const fetchMyWork = async () => {
    try {
      setLoading(true);
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const response = await projectService.getAll();
      
      // Filter projects: only ONGOING or COMPLETED where user is the developer
      const myProjects = response.data
        .filter((p: any) => 
          (p.status === 'ONGOING' || p.status === 'COMPLETED') &&
          p.developerId === user.id
        )
        .map((p: any) => ({
          id: p.id,
          title: p.title,
          description: p.description,
          budget: p.budget || 0,
          status: p.status,
          progress: p.progress || 0,
          duration: p.duration || 'Not specified',
          startDate: p.startDate || p.createdAt,
          deadline: p.deadline,
          clientName: p.clientName || 'Client',
          developerId: p.developerId
        }));

      setProjects(myProjects);
    } catch (error) {
      console.error('Error fetching my work:', error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  const getStats = () => {
    const ongoing = projects.filter(p => p.status === 'ONGOING').length;
    const completed = projects.filter(p => p.status === 'COMPLETED').length;
    const totalEarnings = projects
      .filter(p => p.status === 'COMPLETED')
      .reduce((sum, p) => sum + p.budget, 0);

    return { ongoing, completed, totalEarnings };
  };

  const handleUpdateProgress = (project: Project) => {
    setSelectedProject(project);
    setProgressValue(project.progress);
    setShowProgressModal(true);
  };

  const submitProgressUpdate = async () => {
    if (!selectedProject) return;

    try {
      setUpdatingProgress(selectedProject.id);
      
      // Update progress
      await projectService.updateProgress(selectedProject.id, progressValue);

      // If progress is 100%, update status to COMPLETED
      if (progressValue === 100) {
        await projectService.updateStatus(selectedProject.id, 'COMPLETED');
      }

      // Refresh data
      await fetchMyWork();
      setShowProgressModal(false);
      setSelectedProject(null);
    } catch (error) {
      console.error('Error updating progress:', error);
      alert('Failed to update progress. Please try again.');
    } finally {
      setUpdatingProgress(null);
    }
  };

  const handleUploadFiles = (projectId: number) => {
    // Navigate to file upload page or open file upload modal
    navigate(`/developer/projects/${projectId}/files`);
  };

  const handleMessageClient = (projectId: number) => {
    // Navigate to messages with client
    navigate(`/developer/messages?project=${projectId}`);
  };

  const handleViewDetails = (projectId: number) => {
    navigate(`/developer/projects/${projectId}`);
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'ONGOING': return 'status-ongoing';
      case 'COMPLETED': return 'status-completed';
      default: return '';
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const calculateDaysRemaining = (deadline?: string) => {
    if (!deadline) return null;
    const now = new Date();
    const due = new Date(deadline);
    const diffDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="developer-my-work">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your work...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="developer-my-work">
      <div className="page-header">
        <div>
          <h1>My Work</h1>
          <p className="subtitle">Manage your active projects</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <h3>Active Projects</h3>
            <p className="stat-value">{stats.ongoing}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed</h3>
            <p className="stat-value">{stats.completed}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Earnings</h3>
            <p className="stat-value">${stats.totalEarnings.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No active work yet</h3>
          <p>Start applying to projects to see your work here</p>
          <button className="btn-primary" onClick={() => navigate('/developer/browse')}>
            Browse Projects
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => {
            const daysRemaining = calculateDaysRemaining(project.deadline);
            
            return (
              <div key={project.id} className="project-card">
                <div className="card-header">
                  <div>
                    <h3>{project.title}</h3>
                    <span className={`status-badge ${getStatusClass(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                <p className="project-description">
                  {project.description.length > 120
                    ? `${project.description.substring(0, 120)}...`
                    : project.description}
                </p>

                <div className="progress-section">
                  <div className="progress-header">
                    <span className="progress-label">Progress</span>
                    <span className="progress-value">{project.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="project-details">
                  <div className="detail-item">
                    <span className="detail-icon">💰</span>
                    <span>${project.budget.toLocaleString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">⏱</span>
                    <span>{project.duration}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📅</span>
                    <span>{formatDate(project.startDate)}</span>
                  </div>
                </div>

                {daysRemaining !== null && (
                  <div className={`deadline-info ${daysRemaining < 0 ? 'overdue' : daysRemaining <= 3 ? 'urgent' : ''}`}>
                    <span className="deadline-icon">⏰</span>
                    <span>
                      {daysRemaining < 0 
                        ? `${Math.abs(daysRemaining)} days overdue`
                        : daysRemaining === 0
                        ? 'Due today'
                        : `${daysRemaining} days remaining`
                      }
                    </span>
                  </div>
                )}

                {project.clientName && (
                  <div className="client-info">
                    <span className="client-icon">👤</span>
                    <span>{project.clientName}</span>
                  </div>
                )}

                <div className="card-actions">
                  <button
                    className="btn-secondary"
                    onClick={() => handleViewDetails(project.id)}
                  >
                    View Details
                  </button>
                  <button
                    className="btn-primary"
                    onClick={() => handleUpdateProgress(project)}
                    disabled={project.status === 'COMPLETED'}
                  >
                    Update Progress
                  </button>
                </div>

                <div className="card-actions-secondary">
                  <button
                    className="btn-icon"
                    onClick={() => handleUploadFiles(project.id)}
                    title="Upload Files"
                  >
                    📎 Files
                  </button>
                  <button
                    className="btn-icon"
                    onClick={() => handleMessageClient(project.id)}
                    title="Message Client"
                  >
                    💬 Message
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Progress Update Modal */}
      {showProgressModal && selectedProject && (
        <div className="modal-overlay" onClick={() => setShowProgressModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Update Progress</h3>
              <button className="modal-close" onClick={() => setShowProgressModal(false)}>✕</button>
            </div>

            <div className="modal-body">
              <p className="modal-project-title">{selectedProject.title}</p>
              
              <div className="progress-input-section">
                <label>Progress: {progressValue}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progressValue}
                  onChange={(e) => setProgressValue(Number(e.target.value))}
                  className="progress-slider"
                />
                <div className="progress-preview">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${progressValue}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {progressValue === 100 && (
                <div className="completion-notice">
                  ✅ Setting progress to 100% will mark this project as COMPLETED
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button 
                className="btn-secondary" 
                onClick={() => setShowProgressModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn-primary" 
                onClick={submitProgressUpdate}
                disabled={updatingProgress === selectedProject.id}
              >
                {updatingProgress === selectedProject.id ? 'Updating...' : 'Update Progress'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeveloperMyWork;
