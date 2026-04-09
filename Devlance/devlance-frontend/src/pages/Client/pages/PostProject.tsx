import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userDashboardService } from '../../../services/api';
import './PostProject.css';

const PostProject: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    technologies: '',
    deadline: '',
    imageUrl: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.title || !formData.description || !formData.budget || !formData.technologies) {
      alert('Please fill all required fields');
      return;
    }
    
    setLoading(true);

    try {
      // Check if token exists
      const token = localStorage.getItem('token');
      console.log('=== POST PROJECT DEBUG ===');
      console.log('Token exists:', !!token);
      console.log('Token value:', token ? token.substring(0, 20) + '...' : 'null');
      
      // Prepare request data
      const requestData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        budget: Number(formData.budget),
        technologies: formData.technologies.trim(),
        deadline: formData.deadline || null,
        imageUrl: formData.imageUrl?.trim() || null
      };
      console.log('Request data:', JSON.stringify(requestData, null, 2));
      
      const response = await userDashboardService.createProject(requestData);
      console.log('SUCCESS - Project created:', response.data);
      
      alert('Project posted successfully!');
      navigate('/client/projects');
    } catch (error: any) {
      console.error('=== ERROR DETAILS ===');
      console.error('Full error:', error);
      console.error('Error response:', error.response);
      console.error('Response status:', error.response?.status);
      console.error('Response data:', error.response?.data);
      console.error('Response headers:', error.response?.headers);
      console.error('Error message:', error.message);
      
      // Extract readable error message
      let errorMessage = 'Failed to post project';
      
      if (error.response?.data) {
        const data = error.response.data;
        
        // If data is a string
        if (typeof data === 'string') {
          errorMessage = data;
        }
        // If data has a message property
        else if (data.message) {
          errorMessage = data.message;
        }
        // If data has an error property
        else if (data.error) {
          errorMessage = data.error;
        }
        // If data is an object, stringify it
        else if (typeof data === 'object') {
          errorMessage = JSON.stringify(data);
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      console.error('Final error message:', errorMessage);
      alert(`Failed to post project: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-project">
      <div className="page-header">
        <h1>Post a New Project</h1>
        <p>Describe your project and find the perfect developer</p>
      </div>

      <form onSubmit={handleSubmit} className="project-form">
        <div className="form-group">
          <label>Project Title *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., E-commerce Website Development"
          />
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            required
            rows={6}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe your project requirements in detail..."
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Budget ($) *</label>
            <input
              type="number"
              required
              min="0"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              placeholder="5000"
            />
          </div>

          <div className="form-group">
            <label>Deadline</label>
            <input
              type="date"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Technologies/Skills Required *</label>
          <input
            type="text"
            required
            value={formData.technologies}
            onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
            placeholder="React, Node.js, MongoDB (comma separated)"
          />
        </div>

        <div className="form-group">
          <label>Project Image URL (Optional)</label>
          <input
            type="url"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={() => navigate('/client/projects')}>
            Cancel
          </button>
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Posting...' : 'Post Project'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostProject;
