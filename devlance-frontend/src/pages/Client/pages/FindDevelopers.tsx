import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../../../services/api';
import './FindDevelopers.css';

interface Developer {
  id: number;
  name: string;
  username: string;
  email: string;
  skills?: string;
  bio?: string;
  rating?: number;
}

const FindDevelopers: React.FC = () => {
  const navigate = useNavigate();
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchDevelopers();
  }, []);

  const fetchDevelopers = async () => {
    try {
      const response = await userService.getAll();
      const devs = response.data.filter((u: any) => u.role === 'DEVELOPER');
      setDevelopers(devs);
    } catch (error) {
      console.error('Error fetching developers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDevelopers = developers.filter(dev =>
    dev.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dev.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dev.skills?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading developers...</div>;
  }

  return (
    <div className="find-developers">
      <div className="page-header">
        <h1>Find Developers</h1>
        <p>Browse talented developers for your projects</p>
      </div>

      <div className="search-section">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredDevelopers.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No developers found</h3>
          <p>Try adjusting your search query</p>
        </div>
      ) : (
        <div className="developers-grid">
          {filteredDevelopers.map((dev) => (
            <div key={dev.id} className="developer-card">
              <div className="dev-avatar">
                {dev.name?.charAt(0).toUpperCase() || dev.username?.charAt(0).toUpperCase()}
              </div>
              <h3>{dev.name || dev.username}</h3>
              <p className="dev-email">{dev.email}</p>
              
              {dev.skills && (
                <div className="dev-skills">
                  {dev.skills.split(',').slice(0, 3).map((skill, idx) => (
                    <span key={idx} className="skill-tag">{skill.trim()}</span>
                  ))}
                </div>
              )}

              {dev.bio && (
                <p className="dev-bio">{dev.bio.substring(0, 100)}...</p>
              )}

              <div className="dev-actions">
                <button className="btn-view" onClick={() => navigate(`/client/developers/${dev.id}`)}>
                  View Profile
                </button>
                <button className="btn-message" onClick={() => navigate('/client/messages')}>
                  Message
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FindDevelopers;
