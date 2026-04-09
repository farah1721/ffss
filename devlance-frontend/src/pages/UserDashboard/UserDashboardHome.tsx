import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { userDashboardService } from '../../services/api';
import './UserDashboardHome.css';

const UserDashboardHome: React.FC = () => {
  const [stats, setStats] = useState<any>({});
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsRes, projectsRes, activityRes, notifRes, profileRes] = await Promise.all([
        userDashboardService.getStats(),
        userDashboardService.getProjects(),
        userDashboardService.getUserActivity(),
        userDashboardService.getNotifications(),
        userDashboardService.getProfile(),
      ]);

      setStats(statsRes.data);
      setRecentProjects(projectsRes.data.slice(0, 3));
      setRecentActivity(activityRes.data.slice(0, 5));
      setNotifications(notifRes.data.slice(0, 3));
      setUserName(profileRes.data.name || profileRes.data.username);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="user-dashboard-home">
      <div className="welcome-section">
        <h1>Welcome back, {userName}! 👋</h1>
        <p>Here's what's happening with your projects today.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <h3>{stats.totalProjects || 0}</h3>
            <p>Total Projects</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🚀</div>
          <div className="stat-info">
            <h3>{stats.activeProjects || 0}</h3>
            <p>Active Projects</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{stats.completedProjects || 0}</h3>
            <p>Completed</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{stats.pendingProjects || 0}</h3>
            <p>Pending</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Projects</h2>
            <Link to="/user-dashboard/projects" className="view-all">View All →</Link>
          </div>
          
          {recentProjects.length === 0 ? (
            <div className="empty-state">
              <p>No projects yet</p>
              <Link to="/user-dashboard/projects" className="btn-primary">Create Project</Link>
            </div>
          ) : (
            <div className="projects-preview">
              {recentProjects.map((project) => (
                <Link key={project.id} to={`/user-dashboard/projects/${project.id}`} className="project-preview-card">
                  <div className="project-preview-header">
                    <h3>{project.title}</h3>
                    <span className={`status-badge ${project.status.toLowerCase()}`}>
                      {project.status}
                    </span>
                  </div>
                  <p>{project.description?.substring(0, 100)}...</p>
                  <div className="project-meta">
                    <span>📅 {new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Activity</h2>
            <Link to="/user-dashboard/activity" className="view-all">View All →</Link>
          </div>
          
          {recentActivity.length === 0 ? (
            <div className="empty-state">
              <p>No recent activity</p>
            </div>
          ) : (
            <div className="activity-timeline">
              {recentActivity.map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-dot"></div>
                  <div className="activity-content">
                    <p>{activity.action}</p>
                    <span className="activity-time">
                      {new Date(activity.timestamp).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Notifications</h2>
            <Link to="/user-dashboard/notifications" className="view-all">View All →</Link>
          </div>
          
          {notifications.length === 0 ? (
            <div className="empty-state">
              <p>No new notifications</p>
            </div>
          ) : (
            <div className="notifications-preview">
              {notifications.map((notif) => (
                <div key={notif.id} className={`notification-item ${notif.isRead ? 'read' : 'unread'}`}>
                  <div className="notif-icon">🔔</div>
                  <div className="notif-content">
                    <p>{notif.message}</p>
                    <span>{new Date(notif.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboardHome;
