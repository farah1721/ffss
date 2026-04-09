import React from 'react';
import { useParams } from 'react-router-dom';

const UserProjectDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="user-page">
      <div className="page-header">
        <h1>📁 Project Details</h1>
        <button className="btn-primary">Edit Project</button>
      </div>

      <div className="project-details">
        <div className="detail-section">
          <h3>Project Information</h3>
          <p><strong>Project ID:</strong> {id}</p>
          <p><strong>Name:</strong> E-commerce Website</p>
          <p><strong>Status:</strong> <span className="status-badge active">Active</span></p>
          <p><strong>Progress:</strong> 70%</p>
          <p><strong>Start Date:</strong> March 15, 2026</p>
          <p><strong>Expected Completion:</strong> May 30, 2026</p>
        </div>

        <div className="detail-section" style={{ marginTop: '24px' }}>
          <h3>Project Description</h3>
          <p>A modern e-commerce platform with advanced features including product catalog, shopping cart, payment integration, and order management system.</p>
        </div>

        <div className="detail-section" style={{ marginTop: '24px' }}>
          <h3>Comments & Updates</h3>
          <div className="message-item">
            <h4>Admin</h4>
            <p>Project is progressing well. Design phase completed.</p>
            <span className="message-time">2 days ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProjectDetailsPage;
