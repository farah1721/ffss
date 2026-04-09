import React from 'react';

const UserSaved: React.FC = () => {
  const savedProjects = [
    { id: 1, title: 'Portfolio Template', savedDate: 'April 1, 2026' },
    { id: 2, title: 'Dashboard Design', savedDate: 'March 28, 2026' },
    { id: 3, title: 'Landing Page', savedDate: 'March 25, 2026' },
  ];

  return (
    <div className="user-page">
      <div className="page-header">
        <h1>⭐ Saved Projects</h1>
      </div>

      <div className="projects-grid">
        {savedProjects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>Saved on: {project.savedDate}</p>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button className="btn-view">View Details</button>
              <button className="btn-secondary">Unsave</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserSaved;
