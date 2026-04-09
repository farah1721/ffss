import React, { useEffect, useState } from 'react';
import { applicationService } from '../../../services/api';
import './MyApplications.css';

interface Application {
  id: number;
  projectId: number;
  projectTitle: string;
  coverLetter: string;
  bidAmount: number;
  deliveryTime: number;
  status: string;
  createdAt: string;
}

const MyApplications: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await applicationService.getDeveloperApplications();
      setApplications(response.data);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
    } finally {
      setLoading(false);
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
    <div className="my-applications">
      <div className="page-header">
        <h1>My Applications</h1>
        <p>Track all your project proposals</p>
      </div>

      {applications.length === 0 ? (
        <div className="empty-state">
          <p>You haven't applied to any projects yet.</p>
        </div>
      ) : (
        <div className="applications-grid">
          {applications.map((app) => (
            <div key={app.id} className="application-card">
              <div className="card-header">
                <h3>{app.projectTitle}</h3>
                {getStatusBadge(app.status)}
              </div>
              
              <div className="card-body">
                <div className="info-row">
                  <span className="label">Bid Amount:</span>
                  <span className="value">${app.bidAmount}</span>
                </div>
                <div className="info-row">
                  <span className="label">Delivery Time:</span>
                  <span className="value">{app.deliveryTime} days</span>
                </div>
                <div className="info-row">
                  <span className="label">Applied:</span>
                  <span className="value">{new Date(app.createdAt).toLocaleDateString()}</span>
                </div>
                
                <div className="cover-letter">
                  <strong>Cover Letter:</strong>
                  <p>{app.coverLetter}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyApplications;
