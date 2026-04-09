import React, { useEffect, useState } from 'react';
import { userDashboardService } from '../../services/api';
import './ProgressTracking.css';

const ProgressTracking: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await userDashboardService.getProjects();
      setProjects(response.data);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProgress = (status: string) => {
    const progressMap: any = {
      PENDING: 0,
      ACTIVE: 25,
      ONGOING: 50,
      COMPLETED: 100,
      CANCELLED: 0
    };
    return progressMap[status] || 0;
  };

  const filteredProjects = filter === 'ALL' 
    ? projects 
    : projects.filter(p => p.status === filter);

  if (loading) return <div className="loading">Loading progress...</div>;

  return (
    <div className="progress-tracking">
      <div className="page-header">
        <h1>📊 Progress Tracking</h1>
        <div className="filter-buttons">
          {['ALL', 'PENDING', 'ONGOING', 'COMPLETED'].map(status => (
            <button
              key={status}
              className={`filter-btn ${filter === status ? 'active' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="empty-state">
          <p>No projects found</p>
        </div>
      ) : (
        <div className="progress-list">
          {filteredProjects.map((project) => {
            const progress = getProgress(project.status);
            return (
              <div key={project.id} className="progress-card">
                <div className="progress-header">
                  <h3>{project.title}</h3>
                  <span className={`status-badge ${project.status.toLowerCase()}`}>
                    {project.status}
                  </span>
                </div>
                
                <div className="progress-bar-container">
                  <div className="progress-bar" style={{ width: `${progress}%` }}>
                    <span className="progress-text">{progress}%</span>
                  </div>
                </div>

                <div className="progress-details">
                  <span>📅 Started: {new Date(project.createdAt).toLocaleDateString()}</span>
                  {project.budget && <span>💰 Budget: ${project.budget}</span>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProgressTracking;
