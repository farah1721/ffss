import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './MyWork.css';

interface WorkItem {
  id: number;
  title: string;
  description: string;
  status: string;
  dueDate: string;
  progress: number;
  priority?: string;
  projectName?: string;
  clientName?: string;
}

const MyWork: React.FC = () => {
  const navigate = useNavigate();
  const [workItems, setWorkItems] = useState<WorkItem[]>([]);
  const [filteredWork, setFilteredWork] = useState<WorkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('');

  useEffect(() => {
    fetchWorkItems();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [workItems, searchQuery, statusFilter, priorityFilter]);

  const fetchWorkItems = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockData: WorkItem[] = [
        {
          id: 1,
          title: 'E-commerce Website Development',
          description: 'Build a full-featured e-commerce platform with payment integration',
          status: 'In Progress',
          dueDate: '2024-02-15',
          progress: 65,
          priority: 'High',
          projectName: 'E-commerce Platform',
          clientName: 'Tech Corp'
        },
        {
          id: 2,
          title: 'Mobile App UI Design',
          description: 'Design modern and intuitive UI for mobile application',
          status: 'Pending',
          dueDate: '2024-02-20',
          progress: 0,
          priority: 'Medium',
          projectName: 'Mobile App',
          clientName: 'StartupXYZ'
        },
        {
          id: 3,
          title: 'API Integration',
          description: 'Integrate third-party APIs for payment and authentication',
          status: 'In Progress',
          dueDate: '2024-02-10',
          progress: 80,
          priority: 'High',
          projectName: 'Backend Services',
          clientName: 'Enterprise Inc'
        },
        {
          id: 4,
          title: 'Database Optimization',
          description: 'Optimize database queries and improve performance',
          status: 'Completed',
          dueDate: '2024-01-30',
          progress: 100,
          priority: 'Low',
          projectName: 'Performance Upgrade',
          clientName: 'Tech Solutions'
        },
        {
          id: 5,
          title: 'Security Audit',
          description: 'Conduct comprehensive security audit and fix vulnerabilities',
          status: 'Pending',
          dueDate: '2024-02-25',
          progress: 0,
          priority: 'High',
          projectName: 'Security Enhancement',
          clientName: 'Finance Corp'
        }
      ];
      setWorkItems(mockData);
    } catch (error) {
      console.error('Error fetching work items:', error);
      setWorkItems([]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...workItems];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.projectName?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'All') {
      filtered = filtered.filter(item => item.status === statusFilter);
    }

    // Priority filter
    if (priorityFilter) {
      filtered = filtered.filter(item => item.priority === priorityFilter);
    }

    setFilteredWork(filtered);
  };

  const getStats = () => {
    return {
      total: workItems.length,
      inProgress: workItems.filter(w => w.status === 'In Progress').length,
      completed: workItems.filter(w => w.status === 'Completed').length,
      pending: workItems.filter(w => w.status === 'Pending').length,
      overdue: workItems.filter(w => {
        const due = new Date(w.dueDate);
        return due < new Date() && w.status !== 'Completed';
      }).length
    };
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Completed': return 'status-completed';
      case 'In Progress': return 'status-progress';
      case 'Pending': return 'status-pending';
      default: return '';
    }
  };

  const getPriorityClass = (priority?: string) => {
    switch (priority) {
      case 'High': return 'priority-high';
      case 'Medium': return 'priority-medium';
      case 'Low': return 'priority-low';
      default: return '';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
  };

  const handleViewDetails = (workId: number) => {
    navigate(`/user/work/${workId}`);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setPriorityFilter('');
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="my-work">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your work...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-work">
      <div className="page-header">
        <div>
          <h1>My Work</h1>
          <p className="subtitle">Track and manage your tasks</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Tasks</h3>
            <p className="stat-value">{stats.total}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <h3>In Progress</h3>
            <p className="stat-value">{stats.inProgress}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed</h3>
            <p className="stat-value">{stats.completed}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending</h3>
            <p className="stat-value">{stats.pending}</p>
          </div>
        </div>

        {stats.overdue > 0 && (
          <div className="stat-card stat-card-warning">
            <div className="stat-icon">⚠️</div>
            <div className="stat-content">
              <h3>Overdue</h3>
              <p className="stat-value">{stats.overdue}</p>
            </div>
          </div>
        )}
      </div>

      <div className="filters-section">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search tasks or projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>

        <div className="filters-grid">
          <div className="filter-group">
            <label>Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Priority</label>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        {(searchQuery || statusFilter !== 'All' || priorityFilter) && (
          <div className="filter-actions">
            <button className="btn-clear" onClick={clearFilters}>Clear Filters</button>
          </div>
        )}
      </div>

      {filteredWork.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No work assigned yet</h3>
          <p>Your assigned tasks will appear here</p>
          {(searchQuery || statusFilter !== 'All' || priorityFilter) && (
            <button className="btn-primary" onClick={clearFilters}>Clear Filters</button>
          )}
        </div>
      ) : (
        <div className="work-grid">
          {filteredWork.map((work) => (
            <div key={work.id} className="work-card">
              <div className="card-header">
                <div>
                  <h3>{work.title}</h3>
                  <div className="badges">
                    <span className={`status-badge ${getStatusClass(work.status)}`}>
                      {work.status}
                    </span>
                    {work.priority && (
                      <span className={`priority-badge ${getPriorityClass(work.priority)}`}>
                        {work.priority}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="work-description">
                {work.description.length > 120
                  ? `${work.description.substring(0, 120)}...`
                  : work.description}
              </p>

              {work.projectName && (
                <div className="project-info">
                  <span className="info-icon">📁</span>
                  <span>{work.projectName}</span>
                </div>
              )}

              {work.clientName && (
                <div className="client-info">
                  <span className="info-icon">👤</span>
                  <span>{work.clientName}</span>
                </div>
              )}

              <div className="work-details">
                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <span className={work.dueDate < new Date().toISOString() && work.status !== 'Completed' ? 'overdue' : ''}>
                    {formatDate(work.dueDate)}
                  </span>
                </div>
              </div>

              {work.progress !== undefined && (
                <div className="progress-section">
                  <div className="progress-header">
                    <span className="progress-label">Progress</span>
                    <span className="progress-value">{work.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${work.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <div className="card-actions">
                <button
                  className="btn-primary"
                  onClick={() => handleViewDetails(work.id)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyWork;
