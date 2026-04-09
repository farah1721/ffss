import React, { useState } from 'react';
import { applicationService } from '../../services/api';
import './ApplyModal.css';

interface ApplyModalProps {
  projectId: number;
  projectTitle: string;
  onClose: () => void;
  onSuccess: () => void;
}

const ApplyModal: React.FC<ApplyModalProps> = ({ projectId, projectTitle, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    coverLetter: '',
    bidAmount: '',
    deliveryTime: ''
  });
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: any = {};
    if (!formData.coverLetter.trim()) newErrors.coverLetter = 'Cover letter is required';
    if (!formData.bidAmount || Number(formData.bidAmount) <= 0) newErrors.bidAmount = 'Valid bid amount is required';
    if (!formData.deliveryTime || Number(formData.deliveryTime) <= 0) newErrors.deliveryTime = 'Valid delivery time is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    
    try {
      console.log('=== APPLICATION SUBMISSION DEBUG ===');
      console.log('Project ID:', projectId);
      console.log('Project Title:', projectTitle);
      
      const token = localStorage.getItem('token');
      console.log('Token exists:', !!token);
      console.log('Token value:', token ? token.substring(0, 20) + '...' : 'null');
      
      const requestData = {
        projectId,
        coverLetter: formData.coverLetter.trim(),
        bidAmount: Number(formData.bidAmount),
        deliveryTime: Number(formData.deliveryTime)
      };
      console.log('Request data:', JSON.stringify(requestData, null, 2));
      
      const response = await applicationService.create(requestData);
      console.log('SUCCESS - Application submitted:', response.data);
      
      alert('Application submitted successfully!');
      onSuccess();
      onClose();
    } catch (error: any) {
      console.error('=== APPLICATION ERROR DETAILS ===');
      console.error('Full error:', error);
      console.error('Error response:', error.response);
      console.error('Response status:', error.response?.status);
      console.error('Response data:', error.response?.data);
      console.error('Error message:', error.message);
      
      // Extract readable error message
      let errorMessage = 'Failed to submit application';
      
      if (error.response?.data) {
        const data = error.response.data;
        
        if (typeof data === 'string') {
          errorMessage = data;
        } else if (data.message) {
          errorMessage = data.message;
        } else if (data.error) {
          errorMessage = data.error;
        } else if (typeof data === 'object') {
          errorMessage = JSON.stringify(data);
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      console.error('Final error message:', errorMessage);
      alert(`Failed to submit application: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apply-modal-overlay" onClick={onClose}>
      <div className="apply-modal" onClick={(e) => e.stopPropagation()}>
        <div className="apply-modal-header">
          <h2>Apply to Project</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="apply-modal-body">
          <p className="project-title">Project: <strong>{projectTitle}</strong></p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Cover Letter *</label>
              <textarea
                placeholder="Explain why you are a good fit for this project..."
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                rows={6}
              />
              {errors.coverLetter && <span className="error">{errors.coverLetter}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Bid Amount ($) *</label>
                <input
                  type="number"
                  placeholder="Enter your bid"
                  value={formData.bidAmount}
                  onChange={(e) => setFormData({ ...formData, bidAmount: e.target.value })}
                />
                {errors.bidAmount && <span className="error">{errors.bidAmount}</span>}
              </div>

              <div className="form-group">
                <label>Delivery Time (days) *</label>
                <input
                  type="number"
                  placeholder="Days to complete"
                  value={formData.deliveryTime}
                  onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
                />
                {errors.deliveryTime && <span className="error">{errors.deliveryTime}</span>}
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Proposal'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyModal;
