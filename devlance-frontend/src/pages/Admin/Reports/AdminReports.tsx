import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { reportsService } from '../../../services/api';
import '../Admin.css';
import './AdminReports.css';

interface SummaryStats {
  totalUsers: number;
  totalProjects: number;
  totalMessages: number;
  totalBlogs: number;
  totalLeads: number;
  userGrowth: number;
  projectGrowth: number;
  messageGrowth: number;
  blogGrowth: number;
  leadGrowth: number;
}

interface ChartData {
  name: string;
  value: number;
  users?: number;
  projects?: number;
  messages?: number;
}

interface TopUser {
  id: number;
  name: string;
  email: string;
  activityCount: number;
}

interface RecentActivity {
  id: number;
  type: string;
  description: string;
  timestamp: string;
  user: string;
}

type DateFilter = '7days' | '30days' | '1year';
type CategoryFilter = 'all' | 'users' | 'projects' | 'messages' | 'blogs' | 'leads';

const AdminReports: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState<DateFilter>('30days');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [stats, setStats] = useState<SummaryStats>({
    totalUsers: 0,
    totalProjects: 0,
    totalMessages: 0,
    totalBlogs: 0,
    totalLeads: 0,
    userGrowth: 0,
    projectGrowth: 0,
    messageGrowth: 0,
    blogGrowth: 0,
    leadGrowth: 0
  });
  const [userGrowthData, setUserGrowthData] = useState<ChartData[]>([]);
  const [projectsData, setProjectsData] = useState<ChartData[]>([]);
  const [messagesData, setMessagesData] = useState<ChartData[]>([]);
  const [leadsDistribution, setLeadsDistribution] = useState<ChartData[]>([]);
  const [topUsers, setTopUsers] = useState<TopUser[]>([]);
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);

  useEffect(() => {
    loadReportsData();
  }, [dateFilter, categoryFilter]);

  const loadReportsData = async () => {
    setLoading(true);
    try {
      const rangeParam = dateFilter === '7days' ? '7d' : dateFilter === '30days' ? '30d' : '1y';

      const [summaryRes, userGrowthRes, projectsRes, messagesRes, leadsRes, topUsersRes, activitiesRes] = await Promise.all([
        reportsService.getSummary(rangeParam),
        reportsService.getUserGrowth(rangeParam),
        reportsService.getProjectsStats(rangeParam),
        reportsService.getMessagesActivity(rangeParam),
        reportsService.getLeadsDistribution(),
        reportsService.getTopUsers(),
        reportsService.getRecentActivities()
      ]);

      setStats(summaryRes.data);
      setUserGrowthData(userGrowthRes.data);
      setProjectsData(projectsRes.data);
      setMessagesData(messagesRes.data);
      setLeadsDistribution(leadsRes.data);
      setTopUsers(topUsersRes.data);
      setRecentActivities(activitiesRes.data);
    } catch (error) {
      console.error('Error loading reports:', error);
      setStats({
        totalUsers: 0,
        totalProjects: 0,
        totalMessages: 0,
        totalBlogs: 0,
        totalLeads: 0,
        userGrowth: 0,
        projectGrowth: 0,
        messageGrowth: 0,
        blogGrowth: 0,
        leadGrowth: 0
      });
      setUserGrowthData([]);
      setProjectsData([]);
      setMessagesData([]);
      setLeadsDistribution([]);
      setTopUsers([]);
      setRecentActivities([]);
    } finally {
      setLoading(false);
    }
  };



  const handleExportCSV = () => {
    const csvData = [
      ['Metric', 'Value', 'Growth'],
      ['Total Users', stats.totalUsers, `${stats.userGrowth}%`],
      ['Total Projects', stats.totalProjects, `${stats.projectGrowth}%`],
      ['Total Messages', stats.totalMessages, `${stats.messageGrowth}%`],
      ['Total Blogs', stats.totalBlogs, `${stats.blogGrowth}%`],
      ['Total Leads', stats.totalLeads, `${stats.leadGrowth}%`]
    ];

    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reports-${dateFilter}-${Date.now()}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    window.print();
  };

  const getInsight = (): string => {
    const maxGrowth = Math.max(
      stats.userGrowth,
      stats.projectGrowth,
      stats.messageGrowth,
      stats.blogGrowth,
      stats.leadGrowth
    );

    if (maxGrowth === stats.userGrowth) {
      return `User growth increased by ${stats.userGrowth}% this period - excellent acquisition!`;
    } else if (maxGrowth === stats.leadGrowth) {
      return `Lead generation up by ${stats.leadGrowth}% - marketing efforts paying off!`;
    } else if (maxGrowth === stats.messageGrowth) {
      return `Message activity increased by ${stats.messageGrowth}% - high engagement!`;
    } else if (maxGrowth === stats.projectGrowth) {
      return `Project creation up by ${stats.projectGrowth}% - business is growing!`;
    } else {
      return `Blog content increased by ${stats.blogGrowth}% - keep up the content strategy!`;
    }
  };

  const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  const COLORS = ['#C81D3A', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5'];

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
        <h1>Reports & Analytics</h1>
        <div className="admin-actions">
          <button className="btn btn-secondary" onClick={handleExportCSV}>
            📊 Export CSV
          </button>
          <button className="btn btn-primary" onClick={handleExportPDF}>
            📄 Export PDF
          </button>
        </div>
      </div>

      {/* Filters Section */}
      <div className="reports-filters">
        <div className="filter-group">
          <label>Time Period</label>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${dateFilter === '7days' ? 'active' : ''}`}
              onClick={() => setDateFilter('7days')}
            >
              7 Days
            </button>
            <button
              className={`filter-btn ${dateFilter === '30days' ? 'active' : ''}`}
              onClick={() => setDateFilter('30days')}
            >
              30 Days
            </button>
            <button
              className={`filter-btn ${dateFilter === '1year' ? 'active' : ''}`}
              onClick={() => setDateFilter('1year')}
            >
              1 Year
            </button>
          </div>
        </div>

        <div className="filter-group">
          <label>Category</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            <option value="users">Users</option>
            <option value="projects">Projects</option>
            <option value="messages">Messages</option>
            <option value="blogs">Blogs</option>
            <option value="leads">Leads</option>
          </select>
        </div>
      </div>

      {/* Insights Section */}
      <div className="insights-card">
        <div className="insight-icon">💡</div>
        <div className="insight-content">
          <h3>Key Insight</h3>
          <p>{getInsight()}</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card">
          <div className="summary-icon users">👥</div>
          <div className="summary-content">
            <div className="summary-value">{stats.totalUsers.toLocaleString()}</div>
            <div className="summary-label">Total Users</div>
            <div className="summary-growth positive">
              ↗ +{stats.userGrowth}%
            </div>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon projects">💼</div>
          <div className="summary-content">
            <div className="summary-value">{stats.totalProjects.toLocaleString()}</div>
            <div className="summary-label">Total Projects</div>
            <div className="summary-growth positive">
              ↗ +{stats.projectGrowth}%
            </div>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon messages">✉️</div>
          <div className="summary-content">
            <div className="summary-value">{stats.totalMessages.toLocaleString()}</div>
            <div className="summary-label">Total Messages</div>
            <div className="summary-growth positive">
              ↗ +{stats.messageGrowth}%
            </div>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon blogs">📝</div>
          <div className="summary-content">
            <div className="summary-value">{stats.totalBlogs.toLocaleString()}</div>
            <div className="summary-label">Blog Posts</div>
            <div className="summary-growth positive">
              ↗ +{stats.blogGrowth}%
            </div>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon leads">💬</div>
          <div className="summary-content">
            <div className="summary-value">{stats.totalLeads.toLocaleString()}</div>
            <div className="summary-label">Total Leads</div>
            <div className="summary-growth positive">
              ↗ +{stats.leadGrowth}%
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <h3>User Growth Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E9DDE2" />
              <XAxis dataKey="name" stroke="#6E5A60" />
              <YAxis stroke="#6E5A60" />
              <Tooltip
                contentStyle={{
                  background: '#FFFFFF',
                  border: '1px solid #E9DDE2',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#C81D3A"
                strokeWidth={2}
                dot={{ fill: '#C81D3A', r: 4 }}
                activeDot={{ r: 6 }}
                animationDuration={1000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Projects Created Per Month</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={projectsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E9DDE2" />
              <XAxis dataKey="name" stroke="#6E5A60" />
              <YAxis stroke="#6E5A60" />
              <Tooltip
                contentStyle={{
                  background: '#FFFFFF',
                  border: '1px solid #E9DDE2',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar
                dataKey="projects"
                fill="#C81D3A"
                radius={[8, 8, 0, 0]}
                animationDuration={1000}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Messages Activity Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={messagesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E9DDE2" />
              <XAxis dataKey="name" stroke="#6E5A60" />
              <YAxis stroke="#6E5A60" />
              <Tooltip
                contentStyle={{
                  background: '#FFFFFF',
                  border: '1px solid #E9DDE2',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="messages"
                stroke="#C81D3A"
                fill="#C81D3A"
                fillOpacity={0.3}
                animationDuration={1000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Leads Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={leadsDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                animationDuration={1000}
              >
                {leadsDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Data Tables Section */}
      <div className="tables-section">
        <div className="table-card">
          <h3>Top Active Users</h3>
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Activity Count</th>
                </tr>
              </thead>
              <tbody>
                {topUsers.map((user, index) => (
                  <tr key={user.id}>
                    <td>
                      <span className="rank-badge">#{index + 1}</span>
                    </td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className="activity-count">{user.activityCount}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="table-card">
          <h3>Most Viewed Projects</h3>
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Project</th>
                  <th>Views</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: '#8C7A80' }}>
                    No project data available
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="activities-card">
        <h3>Recent Activities</h3>
        <div className="activities-list">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="activity-item">
              <div className={`activity-icon ${activity.type}`}>
                {activity.type === 'user' && '👤'}
                {activity.type === 'project' && '💼'}
                {activity.type === 'message' && '✉️'}
                {activity.type === 'blog' && '📝'}
                {activity.type === 'lead' && '💬'}
              </div>
              <div className="activity-content">
                <div className="activity-description">{activity.description}</div>
                <div className="activity-meta">
                  <span className="activity-user">{activity.user}</span>
                  <span className="activity-time">{formatTimestamp(activity.timestamp)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AdminReports;
