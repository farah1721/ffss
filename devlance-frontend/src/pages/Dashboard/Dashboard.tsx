import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';

interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  pendingProjects: number;
}

interface RecentProject {
  id: number;
  title: string;
  status: string;
  createdAt: string;
}

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    pendingProjects: 0
  });
  const [recentProjects, setRecentProjects] = useState<RecentProject[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token) {
      navigate('/login');
      return;
    }

    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      
      // Redirect admins to admin panel
      if (parsedUser.role === 'ADMIN') {
        navigate('/admin');
        return;
      }
      
      loadDashboardData();
    }
  }, [navigate]);

  const loadDashboardData = async () => {
    try {
      // Mock data for now - replace with actual API calls
      setStats({
        totalProjects: 12,
        activeProjects: 5,
        completedProjects: 6,
        pendingProjects: 1
      });
      
      setRecentProjects([
        { id: 1, title: 'E-commerce Website', status: 'Active', createdAt: '2024-04-01' },
        { id: 2, title: 'Mobile App UI', status: 'Completed', createdAt: '2024-03-28' },
        { id: 3, title: 'Brand Identity', status: 'Pending', createdAt: '2024-03-25' }
      ]);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: { [key: string]: { bg: string; color: string } } = {
      'Active': { bg: 'rgba(0, 255, 0, 0.1)', color: '#00ff00' },
      'Completed': { bg: 'rgba(0, 123, 255, 0.1)', color: '#007bff' },
      'Pending': { bg: 'rgba(255, 165, 0, 0.1)', color: '#ffa500' }
    };
    return styles[status] || styles['Pending'];
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh'
      }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="page" style={{ padding: '5rem 0', backgroundColor: '#F5EFF1', minHeight: '100vh' }}>
      <div className="container">
        {/* Welcome Section */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', color: '#2B0F14', marginBottom: '0.5rem' }}>
            Welcome back, {user?.name || user?.username}! 👋
          </h1>
          <p style={{ color: '#6E5A60', fontSize: '1.125rem' }}>
            Here's what's happening with your projects today.
          </p>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            background: '#FFFFFF',
            padding: '2rem',
            borderRadius: '16px',
            border: '1px solid #E9DDE2',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(200, 29, 58, 0.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📊</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#2B0F14', marginBottom: '0.5rem' }}>
              {stats.totalProjects}
            </div>
            <div style={{ color: '#8C7A80', fontSize: '0.875rem' }}>Total Projects</div>
          </div>

          <div style={{
            background: '#FFFFFF',
            padding: '2rem',
            borderRadius: '16px',
            border: '1px solid #E9DDE2',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(200, 29, 58, 0.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🚀</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#2B0F14', marginBottom: '0.5rem' }}>
              {stats.activeProjects}
            </div>
            <div style={{ color: '#8C7A80', fontSize: '0.875rem' }}>Active Projects</div>
          </div>

          <div style={{
            background: '#FFFFFF',
            padding: '2rem',
            borderRadius: '16px',
            border: '1px solid #E9DDE2',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(200, 29, 58, 0.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✅</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#2B0F14', marginBottom: '0.5rem' }}>
              {stats.completedProjects}
            </div>
            <div style={{ color: '#8C7A80', fontSize: '0.875rem' }}>Completed Projects</div>
          </div>

          <div style={{
            background: '#FFFFFF',
            padding: '2rem',
            borderRadius: '16px',
            border: '1px solid #E9DDE2',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(200, 29, 58, 0.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>⏳</div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#2B0F14', marginBottom: '0.5rem' }}>
              {stats.pendingProjects}
            </div>
            <div style={{ color: '#8C7A80', fontSize: '0.875rem' }}>Pending Projects</div>
          </div>
        </div>

        {/* Recent Projects */}
        <div style={{
          background: '#FFFFFF',
          padding: '2rem',
          borderRadius: '16px',
          border: '1px solid #E9DDE2',
          marginBottom: '2rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <h2 style={{ fontSize: '1.5rem', color: '#2B0F14', margin: 0 }}>Recent Projects</h2>
            <Link to="/my-projects" style={{
              color: '#C81D3A',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '0.875rem'
            }}>
              View All →
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recentProjects.map(project => {
              const statusStyle = getStatusBadge(project.status);
              return (
                <div key={project.id} style={{
                  padding: '1.5rem',
                  backgroundColor: '#F5EFF1',
                  borderRadius: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'transform 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(4px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
                  <div>
                    <h3 style={{ fontSize: '1.125rem', color: '#2B0F14', marginBottom: '0.5rem' }}>
                      {project.title}
                    </h3>
                    <p style={{ color: '#8C7A80', fontSize: '0.875rem', margin: 0 }}>
                      Created: {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    backgroundColor: statusStyle.bg,
                    color: statusStyle.color,
                    fontSize: '0.875rem',
                    fontWeight: '600'
                  }}>
                    {project.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          <Link to="/my-projects" style={{ textDecoration: 'none' }}>
            <div style={{
              background: '#FFFFFF',
              padding: '2rem',
              borderRadius: '16px',
              border: '1px solid #E9DDE2',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#C81D3A';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E9DDE2';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📁</div>
              <h3 style={{ color: '#2B0F14', marginBottom: '0.5rem' }}>My Projects</h3>
              <p style={{ color: '#6E5A60', margin: 0 }}>View and manage all your projects</p>
            </div>
          </Link>

          <Link to="/profile" style={{ textDecoration: 'none' }}>
            <div style={{
              background: '#FFFFFF',
              padding: '2rem',
              borderRadius: '16px',
              border: '1px solid #E9DDE2',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#C81D3A';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E9DDE2';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>👤</div>
              <h3 style={{ color: '#2B0F14', marginBottom: '0.5rem' }}>Profile Settings</h3>
              <p style={{ color: '#6E5A60', margin: 0 }}>Update your account information</p>
            </div>
          </Link>

          <Link to="/notifications" style={{ textDecoration: 'none' }}>
            <div style={{
              background: '#FFFFFF',
              padding: '2rem',
              borderRadius: '16px',
              border: '1px solid #E9DDE2',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#C81D3A';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E9DDE2';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔔</div>
              <h3 style={{ color: '#2B0F14', marginBottom: '0.5rem' }}>Notifications</h3>
              <p style={{ color: '#6E5A60', margin: 0 }}>Check your latest updates</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;