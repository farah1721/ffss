import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectService, applicationService } from '../../../services/api';
import './ProjectDetails.css';

interface Application {
  id: number;
  developerId: number;
  developerName: string;
  coverLetter: string;
  bidAmount: number;
  deliveryTime: number;
  status: string;
  createdAt: string;
}

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<any>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchProjectDetails();
      fetchApplications();
    }
  }, [id]);

  const fetchProjectDetails = async () => {
    try {
      const response = await projectService.getById(Number(id));
      setProject(response.data);
    } catch (error) {
      console.error('Error fetching project:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async () => {
    try {
      const response = await applicationService.getProjectApplications(Number(id));
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const handleAcceptApplication = async (applicationId: number, developerId: number) => {
    try {
      await applicationService.updateStatus(applicationId, 'ACCEPTED');
      await projectService.update(Number(id), {
        ...project,
        developerId: developerId,
        status: 'ONGOING'
      });
      alert('Developer assigned successfully!');
      fetchProjectDetails();
      fetchApplications();
    } catch (error) {
      console.error('Error accepting application:', error);
      alert('Failed to accept application');
    }
  };

  const handleRejectApplication = async (applicationId: number) => {
    try {
      await applicationService.updateStatus(applicationId, 'REJECTED');
      alert('Application rejected');
      fetchApplications();
    } catch (error) {
      console.error('Error rejecting application:', error);
      alert('Failed to reject application');
    }
  };

  if (loading) {
    return <div className="loading">Loading project details...</div>;
  }

  if (!project) {
    return <div className="error">Project not found</div>;
  }

  return (
    <div className="project-details">
      <button className="btn-back" onClick={() => navigate('/client/projects')}>
        ← Back to Projects
      </button>

      <div className="project-info-card">
        <div className="project-header">
          <div>
            <h1>{project.title}</h1>
            <span className={`status-badge status-${project.status?.toLowerCase()}`}>
              {project.status}
            </span>
          </div>
          <div className="project-budget">
            <span className="budget-label">Budget</span>
            <span className="budget-amount">${project.budget?.toLocaleString()}</span>
          </div>
        </div>

        <div className="project-description">
          <h3>Description</h3>
          <p>{project.description}</p>
        </div>

        {project.technologies && (
          <div className="project-technologies">
            <h3>Required Skills</h3>
            <div className="tech-tags">
              {project.technologies.split(',').map((tech: string, idx: number) => (
                <span key={idx} className="tech-tag">{tech.trim()}</span>
              ))}
            </div>
          </div>
        )}

        {project.developerId && (
          <div className="assigned-developer">
            <h3>Assigned Developer</h3>
            <div className="developer-info">
              <div className="dev-avatar">D</div>
              <div>
                <p className="dev-name">Developer #{project.developerId}</p>
                <button className="btn-chat" onClick={() => navigate('/client/messages')}>
                  Open Chat
                </button>
              </div>
            </div>
          </div>
        )}

        {project.progress !== undefined && (
          <div className="project-progress">
            <h3>Progress</h3>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
            </div>
            <span className="progress-text">{project.progress}%</span>
          </div>
        )}
      </div>

      <div className="applications-section">
        <h2>Applications ({applications.length})</h2>

        {applications.length === 0 ? (
          <div className="empty-state">
            <p>No developers have applied yet</p>
          </div>
        ) : (
          <div className="applications-list">
            {applications.map((app) => (
              <div key={app.id} className={`application-card ${app.status.toLowerCase()}`}>
                <div className="app-header">
                  <div className="dev-info">
                    <div className="dev-avatar">
                      {app.developerName?.charAt(0).toUpperCase() || 'D'}
                    </div>
                    <div>
                      <h3>{app.developerName || `Developer #${app.developerId}`}</h3>
                      <span className={`app-status status-${app.status.toLowerCase()}`}>
                        {app.status}
                      </span>
                    </div>
                  </div>
                  <div className="app-bid">
                    <span className="bid-label">Bid Amount</span>
                    <span className="bid-amount">${app.bidAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="app-details">
                  <div className="detail-item">
                    <span className="detail-icon">⏱</span>
                    <span>Delivery: {app.deliveryTime} days</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📅</span>
                    <span>Applied: {new Date(app.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="app-cover-letter">
                  <h4>Cover Letter</h4>
                  <p>{app.coverLetter}</p>
                </div>

                {app.status === 'PENDING' && (
                  <div className="app-actions">
                    <button
                      className="btn-reject"
                      onClick={() => handleRejectApplication(app.id)}
                    >
                      Reject
                    </button>
                    <button
                      className="btn-accept"
                      onClick={() => handleAcceptApplication(app.id, app.developerId)}
                    >
                      Accept & Assign
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
