import React, { useEffect, useState } from 'react';
import { projectService } from '../../services/api';

const Portfolio: React.FC = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await projectService.getAll();
      setProjects(response.data);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page" style={{ padding: '5rem 0' }}>
      <div className="container">
        <div className="section-title">
          <h1 className="gradient-text">Our Portfolio</h1>
          <p>Showcasing our best work and success stories</p>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner"></div></div>
        ) : (
          <div className="grid grid-3" style={{ marginTop: '3rem' }}>
            {projects.length > 0 ? (
              projects.map((project: any) => (
                <div key={project.id} className="card">
                  {project.imageUrl && (
                    <img src={project.imageUrl} alt={project.title} style={{ width: '100%', borderRadius: '12px', marginBottom: '1rem' }} />
                  )}
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.technologies && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
                      {project.technologies.split(',').map((tech: string, i: number) => (
                        <span key={i} className="tech-tag">{tech.trim()}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p>No projects available yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
