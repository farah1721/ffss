import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { userDashboardService } from '../../services/api';
import '../UserDashboard/MyProjects.css';

const SavedProjects: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSavedProjects();
  }, []);

  const loadSavedProjects = async () => {
    try {
      const response = await userDashboardService.getSavedProjects();
      setProjects(response.data);
    } catch (error) {
      console.error('Error loading saved projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (projectId: number) => {
    try {
      await userDashboardService.unsaveProject(projectId);
      loadSavedProjects();
    } catch (error) {
      console.error('Error removing project:', error);
    }
  };

  if (loading) return <div className="loading">Loading saved projects...</div>;

  return (
    <div className="my-projects">
      <div className="page-header">
        <h1>⭐ Saved Projects</h1>
      </div>

      {projects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">⭐</div>
          <h2>No saved projects</h2>
          <p>Save projects to access them quickly</p>
          <Link to="/user-dashboard/projects" className="btn-primary">
            Browse Projects
          </Link>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              {project.imageUrl && (
                <div className="project-image" style={{ backgroundImage: `url(${project.imageUrl})` }} />
              )}
              
              <div className="project-content">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <span className={`status-badge ${project.status.toLowerCase()}`}>
                    {project.status}
                  </span>
                </div>

                <p className="project-description">{project.description}</p>

                {project.technologies && (
                  <div className="tech-tags">
                    {project.technologies.split(',').map((tech: string, i: number) => (
                      <span key={i} className="tech-tag">{tech.trim()}</span>
                    ))}
                  </div>
                )}

                <div className="project-actions">
                  <Link to={`/user-dashboard/projects/${project.id}`} className="btn-action view">
                    👁️ View Details
                  </Link>
                  <button onClick={() => handleUnsave(project.id)} className="btn-action delete">
                    ❌ Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedProjects;
