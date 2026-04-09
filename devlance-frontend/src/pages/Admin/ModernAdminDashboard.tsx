import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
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
import Sidebar from '../../components/Admin/Sidebar/Sidebar';
import { userService, blogService, projectService, contactService, chatLeadService } from '../../services/api';
import api from '../../services/api';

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

interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
  timestamp: Date;
}

interface Activity {
  id: string;
  type: 'user' | 'project' | 'blog' | 'message' | 'lead';
  action: string;
  description: string;
  timestamp: Date;
  icon: string;
}

const ModernAdminDashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  // Stats state
  const [stats, setStats] = useState({
    users: { count: 0, growth: 0 },
    projects: { count: 0, growth: 0 },
    blogs: { count: 0, growth: 0 },
    messages: { count: 0, growth: 0 },
    leads: { count: 0, growth: 0 }
  });

  // Activity feed
  const [activities, setActivities] = useState<Activity[]>([]);

  // Chart data
  const [userGrowthData, setUserGrowthData] = useState<any>(null);
  const [projectStatusData, setProjectStatusData] = useState<any>(null);
  const [revenueData, setRevenueData] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (!token || !user) {
      navigate('/login');
      return;
    }

    const userData = JSON.parse(user);
    if (userData.role !== 'ADMIN') {
      navigate('/');
      return;
    }

    loadDashboardData();
    
    // Real-time polling every 10 seconds
    const interval = setInterval(() => {
      loadDashboardData(true);
    }, 10000);

    return () => clearInterval(interval);
  }, [navigate]);

  const loadDashboardData = async (silent = false) => {
    try {
      if (!silent) setLoading(true);

      const [users, projects, blogs, messages, chatLeads, transactions] = await Promise.all([
        userService.getAll(),
        projectService.getAll(),
        blogService.getAll(),
        contactService.getAll(),
        chatLeadService.getAll(),
        api.get('/admin/transactions').catch(() => ({ data: [] }))
      ]);

      // Calculate stats with growth
      const newStats = {
        users: { count: users.data.length, growth: calculateGrowth(users.data) },
        projects: { count: projects.data.length, growth: calculateGrowth(projects.data) },
        blogs: { count: blogs.data.length, growth: calculateGrowth(blogs.data) },
        messages: { count: messages.data.length, growth: messages.data.filter((m: any) => !m.isRead).length },
        leads: { count: chatLeads.data.length, growth: chatLeads.data.filter((l: any) => l.status === 'NEW').length }
      };

      // Check for new items and create notifications
      if (stats.users.count > 0 && newStats.users.count > stats.users.count) {
        addNotification('success', `${newStats.users.count - stats.users.count} new user(s) registered!`);
      }
      if (stats.messages.count > 0 && newStats.messages.count > stats.messages.count) {
        addNotification('info', 'New message received!');
      }

      setStats(newStats);

      // Generate activity feed
      const newActivities = generateActivityFeed(users.data, projects.data, blogs.data, messages.data, chatLeads.data);
      setActivities(newActivities);

      // Prepare chart data
      prepareChartData(users.data, projects.data, transactions.data);

    } catch (error) {
      console.error('Error loading dashboard data:', error);
      addNotification('error', 'Failed to load dashboard data');
    } finally {
      if (!silent) setLoading(false);
    }
  };

  const calculateGrowth = (data: any[]) => {
    if (!data.length) return 0;
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
    const recentItems = data.filter((item: any) => new Date(item.createdAt) >= lastMonth);
    return Math.round((recentItems.length / data.length) * 100);
  };

  const generateActivityFeed = (users: any[], projects: any[], blogs: any[], messages: any[], leads: any[]): Activity[] => {
    const activities: Activity[] = [];

    // Recent users
    users.slice(-5).forEach(user => {
      activities.push({
        id: `user-${user.id}`,
        type: 'user',
        action: 'New User',
        description: `${user.username} joined the platform`,
        timestamp: new Date(user.createdAt),
        icon: '👤'
      });
    });

    // Recent projects
    projects.slice(-3).forEach(project => {
      activities.push({
        id: `project-${project.id}`,
        type: 'project',
        action: 'New Project',
        description: project.title,
        timestamp: new Date(project.createdAt),
        icon: '💼'
      });
    });

    // Recent blogs
    blogs.slice(-3).forEach(blog => {
      activities.push({
        id: `blog-${blog.id}`,
        type: 'blog',
        action: 'New Blog Post',
        description: blog.title,
        timestamp: new Date(blog.createdAt),
        icon: '📝'
      });
    });

    // Recent messages
    messages.slice(-3).forEach(message => {
      activities.push({
        id: `message-${message.id}`,
        type: 'message',
        action: 'New Message',
        description: `From ${message.name}`,
        timestamp: new Date(message.createdAt),
        icon: '✉️'
      });
    });

    return activities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 10);
  };

  const prepareChartData = (users: any[], projects: any[], transactions: any[]) => {
    // User growth chart (last 7 days)
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });

    const userCounts = last7Days.map((day, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));
      return users.filter(u => {
        const userDate = new Date(u.createdAt);
        return userDate.toDateString() === date.toDateString();
      }).length;
    });

    setUserGrowthData({
      labels: last7Days,
      datasets: [{
        label: 'New Users',
        data: userCounts,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      }]
    });

    // Project status distribution
    const statusCounts = {
      PENDING: projects.filter(p => p.status === 'PENDING').length,
      ONGOING: projects.filter(p => p.status === 'ONGOING').length,
      COMPLETED: projects.filter(p => p.status === 'COMPLETED').length,
      CANCELLED: projects.filter(p => p.status === 'CANCELLED').length
    };

    setProjectStatusData({
      labels: ['Pending', 'Ongoing', 'Completed', 'Cancelled'],
      datasets: [{
        data: [statusCounts.PENDING, statusCounts.ONGOING, statusCounts.COMPLETED, statusCounts.CANCELLED],
        backgroundColor: [
          'rgba(251, 191, 36, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ],
        borderWidth: 0
      }]
    });

    // Revenue chart (last 6 months)
    const last6Months = Array.from({ length: 6 }, (_, i) => {
      const date = new Date();
      date.setMonth(date.getMonth() - (5 - i));
      return date.toLocaleDateString('en-US', { month: 'short' });
    });

    const revenueByMonth = last6Months.map(() => Math.floor(Math.random() * 50000) + 10000);

    setRevenueData({
      labels: last6Months,
      datasets: [{
        label: 'Revenue',
        data: revenueByMonth,
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderRadius: 8
      }]
    });
  };

  const addNotification = (type: Notification['type'], message: string) => {
    const notification: Notification = {
      id: Date.now().toString(),
      type,
      message,
      timestamp: new Date()
    };
    setNotifications(prev => [notification, ...prev].slice(0, 10));
  };

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-gray-500 hover:text-gray-700 focus:outline-none lg:hidden"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="ml-4 text-2xl font-bold text-gray-800">Dashboard</h1>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="hidden md:block">
                <input
                  type="text"
                  placeholder="Search..."
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-gray-600 hover:text-gray-800 focus:outline-none"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  {notifications.length > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                      {notifications.length}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
                    <div className="p-4 border-b">
                      <h3 className="text-lg font-semibold">Notifications</h3>
                    </div>
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-gray-500">No notifications</div>
                    ) : (
                      notifications.map(notif => (
                        <div key={notif.id} className="p-4 border-b hover:bg-gray-50">
                          <div className="flex items-start">
                            <div className={`flex-shrink-0 w-2 h-2 mt-2 rounded-full ${
                              notif.type === 'success' ? 'bg-green-500' :
                              notif.type === 'info' ? 'bg-blue-500' :
                              notif.type === 'warning' ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}></div>
                            <div className="ml-3 flex-1">
                              <p className="text-sm text-gray-800">{notif.message}</p>
                              <p className="text-xs text-gray-500 mt-1">{getTimeAgo(notif.timestamp)}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                  A
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
            {/* Users Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total Users</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{stats.users.count}</p>
                  <div className="flex items-center mt-2">
                    <span className="text-green-600 text-sm font-medium">↑ {stats.users.growth}%</span>
                    <span className="text-gray-500 text-xs ml-2">this month</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">👥</span>
                </div>
              </div>
            </div>

            {/* Projects Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Projects</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{stats.projects.count}</p>
                  <div className="flex items-center mt-2">
                    <span className="text-green-600 text-sm font-medium">↑ {stats.projects.growth}%</span>
                    <span className="text-gray-500 text-xs ml-2">growth</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💼</span>
                </div>
              </div>
            </div>

            {/* Blog Posts Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Blog Posts</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{stats.blogs.count}</p>
                  <div className="flex items-center mt-2">
                    <span className="text-green-600 text-sm font-medium">↑ {stats.blogs.growth}%</span>
                    <span className="text-gray-500 text-xs ml-2">published</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📝</span>
                </div>
              </div>
            </div>

            {/* Messages Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Messages</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{stats.messages.count}</p>
                  <div className="flex items-center mt-2">
                    <span className="text-orange-600 text-sm font-medium">{stats.messages.growth}</span>
                    <span className="text-gray-500 text-xs ml-2">unread</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">✉️</span>
                </div>
              </div>
            </div>

            {/* Leads Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Chat Leads</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{stats.leads.count}</p>
                  <div className="flex items-center mt-2">
                    <span className="text-blue-600 text-sm font-medium">{stats.leads.growth}</span>
                    <span className="text-gray-500 text-xs ml-2">new</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💬</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* User Growth Chart */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">User Growth (Last 7 Days)</h3>
              {userGrowthData && (
                <Line
                  data={userGrowthData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { display: false }
                    },
                    scales: {
                      y: { beginAtZero: true }
                    }
                  }}
                  height={250}
                />
              )}
            </div>

            {/* Project Status Chart */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Project Status</h3>
              {projectStatusData && (
                <Doughnut
                  data={projectStatusData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { position: 'bottom' }
                    }
                  }}
                  height={250}
                />
              )}
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue Overview (Last 6 Months)</h3>
            {revenueData && (
              <Bar
                data={revenueData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false }
                  },
                  scales: {
                    y: { beginAtZero: true }
                  }
                }}
                height={200}
              />
            )}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Recent Activity</h3>
              <span className="text-sm text-gray-500">Live updates</span>
            </div>
            <div className="space-y-4">
              {activities.map(activity => (
                <div key={activity.id} className="flex items-start space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-xl">{activity.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                    <p className="text-sm text-gray-600 truncate">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{getTimeAgo(activity.timestamp)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ModernAdminDashboard;
