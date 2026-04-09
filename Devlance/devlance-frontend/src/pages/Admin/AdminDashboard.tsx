import React, { useState, useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';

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

import CollapsibleSidebar from '../../components/Admin/CollapsibleSidebar/CollapsibleSidebar';
import AdminNavbar from '../../components/Admin/AdminNavbar/AdminNavbar';

import {
  userService,
  blogService,
  projectService,
  contactService,
  chatLeadService
} from '../../services/api';

import '../Admin/Admin.css';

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

const AdminDashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    users: 0,
    projects: 0,
    blogs: 0,
    messages: 0,
    chatLeads: 0
  });

  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (!token || !user) {
      navigate('/login');
      return;
    }

    try {
      const userData = JSON.parse(user);

      if (!userData.role?.includes('ADMIN')) {
        navigate('/');
        return;
      }
    } catch {
      navigate('/login');
      return;
    }

    loadDashboardData();

    const interval = setInterval(() => {
      loadDashboardData();
    }, 10000);

    return () => clearInterval(interval);
  }, [navigate]);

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
        name: u.name || 'User',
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

    activities.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    setRecentActivity(activities.slice(0, 10));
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

  const chartData = {
    labels: ['Users', 'Projects', 'Blogs', 'Messages', 'Leads'],
    datasets: [
      {
        label: 'System Overview',
        data: [
          stats.users,
          stats.projects,
          stats.blogs,
          stats.messages,
          stats.chatLeads
        ],
        borderColor: '#C81D3A',
        backgroundColor: 'rgba(200, 29, 58, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const barData = {
    labels: ['Users', 'Projects', 'Blogs', 'Messages', 'Leads'],
    datasets: [
      {
        label: 'Stats',
        data: [
          stats.users,
          stats.projects,
          stats.blogs,
          stats.messages,
          stats.chatLeads
        ],
        backgroundColor: '#C81D3A'
      }
    ]
  };

  const pieData = {
    labels: ['Users', 'Projects', 'Blogs', 'Messages', 'Leads'],
    datasets: [
      {
        data: [
          stats.users,
          stats.projects,
          stats.blogs,
          stats.messages,
          stats.chatLeads
        ],
        backgroundColor: ['#C81D3A', '#E9DDE2', '#6E5A60', '#8C7A80', '#F5EFF1']
      }
    ]
  };

  const doughnutData = {
    labels: ['Users', 'Messages', 'Content'],
    datasets: [
      {
        data: [
          stats.users,
          stats.messages,
          stats.projects + stats.blogs
        ],
        backgroundColor: ['#C81D3A', '#6E5A60', '#8C7A80']
      }
    ]
  };

  if (loading) {
    return (
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
    );
  }

  return (
      <div className="admin-layout">

        <CollapsibleSidebar
            isOpen={sidebarOpen}
            isCollapsed={false}
            onClose={() => setSidebarOpen(false)}
        />

        <main className="admin-main">

          <AdminNavbar onToggleSidebar={() => {}} />

          <div className="analytics-grid">
            <div>Users: {stats.users}</div>
            <div>Projects: {stats.projects}</div>
            <div>Blogs: {stats.blogs}</div>
            <div>Messages: {stats.messages}</div>
            <div>Leads: {stats.chatLeads}</div>
          </div>

          <div style={{ height: 280 }}>
            <Line data={chartData} />
          </div>

          <div style={{ height: 280 }}>
            <Bar data={barData} />
          </div>

          <div style={{ height: 280 }}>
            <Pie data={pieData} />
          </div>

          <div style={{ height: 280 }}>
            <Doughnut data={doughnutData} />
          </div>

          <table>
            <thead>
            <tr>
              <th>Type</th>
              <th>Name</th>
              <th>Email</th>
              <th>Time</th>
            </tr>
            </thead>

            <tbody>
            {recentActivity.map(a => (
                <tr key={a.id}>
                  <td>{a.type}</td>
                  <td>{a.name}</td>
                  <td>{a.email}</td>
                  <td>{formatTime(a.createdAt)}</td>
                </tr>
            ))}
            </tbody>
          </table>

          <Outlet />

        </main>

        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          ☰
        </button>

      </div>
  );
};

export default AdminDashboard;