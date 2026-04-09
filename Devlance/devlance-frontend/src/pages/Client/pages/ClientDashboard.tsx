import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectService } from '../../../services/api';
import './ClientDashboard.css';

const ClientDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    totalSpent: 0
  });
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const response = await projectService.getAll();
      const allProjects = response.data;
      const clientProjects = allProjects.filter((p: any) => p.clientId === user.id);

      const activeCount = clientProjects.filter((p: any) => p.status === 'ONGOING' || p.status === 'PENDING').length;
      const completedCount = clientProjects.filter((p: any) => p.status === 'COMPLETED').length;
      const totalSpent = clientProjects.reduce((sum: number, p: any) => sum + (p.budget || 0), 0);

      setStats({
        totalProjects: clientProjects.length,
        activeProjects: activeCount,
        completedProjects: completedCount,
        totalSpent: totalSpent
      });

      setRecentProjects(clientProjects.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'ONGOING': return 'status-progress';
      case 'COMPLETED': return 'status-completed';
      case 'PENDING': return 'status-pending';
      default: return '';
    }
  };

  const formatStatus = (status: string) => {
    if (status === 'ONGOING') return 'In Progress';
    return status?.charAt(0) + status?.slice(1).toLowerCase();
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="client-dashboard">
      <div className="dashboard-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening with your projects</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📁</div>
          <div className="stat-content">
            <h3>Total Projects</h3>
            <p className="stat-value">{stats.totalProjects}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <h3>Active Projects</h3>
            <p className="stat-value">{stats.activeProjects}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed</h3>
            <p className="stat-value">{stats.completedProjects}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Spent</h3>
            <p className="stat-value">${stats.totalSpent.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="recent-projects-section">
        <div className="section-header">
          <h2>Recent Projects</h2>
          <button className="btn-view-all" onClick={() => navigate('/client/projects')}>View All</button>
        </div>

        {recentProjects.length === 0 ? (
          <div className="empty-state">
            <p>You have no projects yet</p>
            <button className="btn-create" onClick={() => navigate('/client/projects/create')}>
              Create Your First Project
            </button>
          </div>
        ) : (
          <div className="projects-table">
            <table>
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Developer</th>
                  <th>Status</th>
                  <th>Progress</th>
                  <th>Budget</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentProjects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <div className="project-title">{project.title}</div>
                    </td>
                    <td>{project.developerId ? `Developer #${project.developerId}` : 'Not Assigned'}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(project.status)}`}>
                        {formatStatus(project.status)}
                      </span>
                    </td>
                    <td>
                      <div className="progress-container">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${project.progress || 0}%` }}></div>
                        </div>
                        <span className="progress-text">{project.progress || 0}%</span>
                      </div>
                    </td>
                    <td>${project.budget?.toLocaleString() || 0}</td>
                    <td>
                      <button className="btn-action" onClick={() => navigate(`/client/projects/${project.id}`)}>View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientDashboard;
