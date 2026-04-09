import React, { useEffect, useState } from 'react';
import { applicationService } from '../../../services/api';
import './ProjectApplications.css';

interface Application {
  id: number;
  developerId: number;
  developerName: string;
  developerEmail: string;
  coverLetter: string;
  bidAmount: number;
  deliveryTime: number;
  status: string;
  createdAt: string;
}

interface ProjectApplicationsProps {
  projectId: number;
}

const ProjectApplications: React.FC<ProjectApplicationsProps> = ({ projectId }) => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, [projectId]);

  const fetchApplications = async () => {
    try {
      const response = await applicationService.getProjectApplications(projectId);
      setApplications(response.data);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (applicationId: number, status: string) => {
    try {
      await applicationService.updateStatus(applicationId, status);
      alert(`Application ${status.toLowerCase()} successfully!`);
      fetchApplications();
    } catch (error) {
      alert('Failed to update application status');
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap: any = {
      PENDING: { class: 'status-pending', label: 'Pending' },
      ACCEPTED: { class: 'status-accepted', label: 'Accepted' },
      REJECTED: { class: 'status-rejected', label: 'Rejected' }
    };
    const statusInfo = statusMap[status] || statusMap.PENDING;
    return <span className={`status-badge ${statusInfo.class}`}>{statusInfo.label}</span>;
  };

  if (loading) return <div className="loading">Loading applications...</div>;

  return (
    <div className="project-applications">
      <h2>Applications ({applications.length})</h2>

      {applications.length === 0 ? (
        <div className="empty-state">
          <p>No applications yet for this project.</p>
        </div>
      ) : (
        <div className="applications-list">
          {applications.map((app) => (
            <div key={app.id} className="application-item">
              <div className="app-header">
                <div className="developer-info">
                  <h3>{app.developerName}</h3>
                  <p>{app.developerEmail}</p>
                </div>
                {getStatusBadge(app.status)}
              </div>

              <div className="app-details">
                <div className="detail-item">
                  <span className="label">Bid Amount:</span>
                  <span className="value">${app.bidAmount}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Delivery Time:</span>
                  <span className="value">{app.deliveryTime} days</span>
                </div>
                <div className="detail-item">
                  <span className="label">Applied:</span>
                  <span className="value">{new Date(app.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="cover-letter-section">
                <strong>Cover Letter:</strong>
                <p>{app.coverLetter}</p>
              </div>

              {app.status === 'PENDING' && (
                <div className="app-actions">
                  <button
                    className="btn-accept"
                    onClick={() => handleStatusUpdate(app.id, 'ACCEPTED')}
                  >
                    Accept
                  </button>
                  <button
                    className="btn-reject"
                    onClick={() => handleStatusUpdate(app.id, 'REJECTED')}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectApplications;
