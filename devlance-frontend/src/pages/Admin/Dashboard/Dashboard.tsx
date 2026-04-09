import React, { useState, useEffect } from 'react';
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import {
  userService,
  blogService,
  projectService,
  contactService,
  chatLeadService
} from '../../../services/api';
import './Dashboard.css';
import './DashboardFullWidth.css'; // ADDED: Dashboard-specific full-width overrides

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    users: 0,
    projects: 0,
    blogs: 0,
    messages: 0,
    chatLeads: 0
  });
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    loadDashboardData();
    const interval = setInterval(loadDashboardData, 10000);
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      const [users, projects, blogs, messages, leads] = await Promise.all([
        userService.getAll(),
        projectService.getAll(),
        blogService.getAll(),
        contactService.getAll(),
        chatLeadService.getAll()
      ]);

      const usersData = users?.data || [];
      const projectsData = projects?.data || [];
      const blogsData = blogs?.data || [];
      const messagesData = messages?.data || [];
      const leadsData = leads?.data || [];

      setStats({
        users: usersData.length,
        projects: projectsData.length,
        blogs: blogsData.length,
        messages: messagesData.length,
        chatLeads: leadsData.length
      });

      buildActivity(usersData, messagesData, leadsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const buildActivity = (users: any[], messages: any[], leads: any[]) => {
    const activities: any[] = [];

    users.forEach(u => {
      activities.push({
        id: `u-${u.id}`,
        type: 'user',
        name: u.name || u.username || 'User',
        email: u.email || '',
        createdAt: u.createdAt || new Date().toISOString(),
        isRead: true
      });
    });

    messages.forEach(m => {
      activities.push({
        id: `m-${m.id}`,
        type: 'message',
        name: m.name || 'Message',
        email: m.email || '',
        createdAt: m.createdAt || new Date().toISOString(),
        isRead: m.isRead || false
      });
    });

    leads.forEach(l => {
      activities.push({
        id: `l-${l.id}`,
        type: 'lead',
        name: l.name || 'Lead',
        email: l.email || '',
        createdAt: l.createdAt || new Date().toISOString(),
        isRead: l.isRead || false
      });
    });

    const sorted = activities.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    setRecentActivity(sorted.slice(0, 10));
  };

  const formatTime = (date: string) => {
    const d = new Date(date);
    const diff = Date.now() - d.getTime();
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins} min ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString();
  };

  const getTypeBadge = (type: string) => {
    const badges: any = {
      user: { class: 'badge-user', label: 'User', icon: '👤' },
      message: { class: 'badge-message', label: 'Message', icon: '✉️' },
      lead: { class: 'badge-lead', label: 'Lead', icon: '💬' },
      admin: { class: 'badge-admin', label: 'Admin', icon: '⚙️' }
    };
    return badges[type] || { class: '', label: type, icon: '📌' };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'top' as const },
      tooltip: { enabled: true }
    },
    scales: {
      y: { beginAtZero: true, ticks: { precision: 0 } }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' as const } }
  };

  const chartData = {
    labels: ['Users', 'Projects', 'Blogs', 'Messages', 'Leads'],
    datasets: [{
      label: 'System Overview',
      data: [stats.users, stats.projects, stats.blogs, stats.messages, stats.chatLeads],
      borderColor: '#C81D3A',
      backgroundColor: 'rgba(200, 29, 58, 0.1)',
      fill: true,
      tension: 0.4
    }]
  };

  const barData = {
    labels: ['Users', 'Projects', 'Blogs', 'Messages', 'Leads'],
    datasets: [{
      label: 'Stats',
      data: [stats.users, stats.projects, stats.blogs, stats.messages, stats.chatLeads],
      backgroundColor: '#C81D3A'
    }]
  };

  const pieData = {
    labels: ['Users', 'Projects', 'Blogs', 'Messages', 'Leads'],
    datasets: [{
      data: [stats.users, stats.projects, stats.blogs, stats.messages, stats.chatLeads],
      backgroundColor: ['#C81D3A', '#E9DDE2', '#6E5A60', '#8C7A80', '#F5EFF1']
    }]
  };

  const doughnutData = {
    labels: ['Users', 'Messages', 'Content'],
    datasets: [{
      data: [stats.users, stats.messages, stats.projects + stats.blogs],
      backgroundColor: ['#C81D3A', '#6E5A60', '#8C7A80']
    }]
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <>
      <div className="admin-topbar">
        <h1>Dashboard</h1>
        <span>{new Date().toLocaleDateString()}</span>
      </div>

      <div className="analytics-grid">
        {[
          { label: 'Users', value: stats.users, icon: '👥' },
          { label: 'Projects', value: stats.projects, icon: '💼' },
          { label: 'Blogs', value: stats.blogs, icon: '📝' },
          { label: 'Messages', value: stats.messages, icon: '✉️' },
          { label: 'Leads', value: stats.chatLeads, icon: '💬' }
        ].map((item, i) => (
          <div key={i} className="analytics-card">
            <div className="analytics-card-header">
              <div>
                <div className="analytics-card-value">{item.value}</div>
                <div className="analytics-card-label">{item.label}</div>
              </div>
              <div className="analytics-card-icon">{item.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-container">
          <h3>Growth Over Time</h3>
          <div style={{ height: '280px' }}>
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-container">
          <h3>Platform Comparison</h3>
          <div style={{ height: '280px' }}>
            <Bar data={barData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-container">
          <h3>Data Distribution</h3>
          <div style={{ height: '280px' }}>
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>

        <div className="chart-container">
          <h3>Status Overview</h3>
          <div style={{ height: '280px' }}>
            <Doughnut data={doughnutData} options={pieOptions} />
          </div>
        </div>
      </div>

      <div className="data-table-container">
        <div className="data-table-header">
          <h3>Recent Activity</h3>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Name</th>
              <th>Email</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentActivity.length ? recentActivity.map(a => {
              const badge = getTypeBadge(a.type);
              return (
                <tr key={a.id}>
                  <td>
                    <span className={`badge ${badge.class}`}>
                      {badge.icon} {badge.label}
                    </span>
                  </td>
                  <td>{a.name}</td>
                  <td>{a.email}</td>
                  <td>{formatTime(a.createdAt)}</td>
                  <td>
                    <span className={`badge ${a.isRead ? 'badge-read' : 'badge-new'}`}>
                      {a.isRead ? 'Read' : 'New'}
                    </span>
                  </td>
                </tr>
              );
            }) : (
              <tr>
                <td colSpan={5}>No activity</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Dashboard;
