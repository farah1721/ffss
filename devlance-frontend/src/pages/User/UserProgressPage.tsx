import React from 'react';

const UserProgressPage: React.FC = () => {
  const projects = [
    { id: 1, name: 'E-commerce Website', progress: 70, status: 'Active' },
    { id: 2, name: 'Mobile App UI', progress: 100, status: 'Completed' },
    { id: 3, name: 'Brand Identity', progress: 45, status: 'Active' },
  ];

  return (
    <div className="user-page">
      <div className="page-header">
        <h1>📊 Progress Tracking</h1>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <div key={project.id} className="project-item">
            <div className="project-info">
              <h4>{project.name}</h4>
              <span className={`status-badge-modern ${project.status.toLowerCase()}`}>
                {project.status}
              </span>
            </div>
            <div className="project-progress">
              <div className="progress-info">
                <span>Progress</span>
                <span className="progress-percent">{project.progress}%</span>
              </div>
              <div className="progress-bar-modern">
                <div 
                  className="progress-fill-modern" 
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserProgressPage;
