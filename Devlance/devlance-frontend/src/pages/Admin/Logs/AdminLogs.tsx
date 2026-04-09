import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../Admin/Admin.css';

interface ActivityLog {
  id: number;
  user: string;
  action: string;
  target: string;
  timestamp: string;
  details?: {
    old?: string;
    new?: string;
  };
}

const mockLogs: ActivityLog[] = [
  {
    id: 1001,
    user: "Admin",
    action: "CREATE_PROJECT",
    target: "E-commerce Website",
    timestamp: "2024-04-03T10:30:00",
    details: { old: "", new: "Project created" }
  },
  {
    id: 1002,
    user: "Sarah Johnson",
    action: "SEND_MESSAGE",
    target: "Chat with client",
    timestamp: "2024-04-03T10:20:00"
  },
  {
    id: 1003,
    user: "Ahmad Khaled",
    action: "DELETE_USER",
    target: "Test User",
    timestamp: "2024-04-03T09:50:00",
    details: { old: "Active", new: "Deleted" }
  },
  {
    id: 1004,
    user: "System",
    action: "LOGIN",
    target: "Admin Panel",
    timestamp: "2024-04-03T09:30:00"
  },
  {
    id: 1005,
    user: "Lina Tech",
    action: "UPDATE_PROJECT",
    target: "Mobile App UI",
    timestamp: "2024-04-03T08:45:00",
    details: { old: "In Progress", new: "Completed" }
  },
  {
    id: 1006,
    user: "Michael Brown",
    action: "CREATE_USER",
    target: "New Developer Account",
    timestamp: "2024-04-03T08:15:00"
  },
  {
    id: 1007,
    user: "Emma Wilson",
    action: "UPDATE_SETTINGS",
    target: "Platform Configuration",
    timestamp: "2024-04-03T07:50:00",
    details: { old: "Maintenance: Off", new: "Maintenance: On" }
  },
  {
    id: 1008,
    user: "System",
    action: "LOGOUT",
    target: "Admin Panel",
    timestamp: "2024-04-03T07:30:00"
  },
  {
    id: 1009,
    user: "David Lee",
    action: "DELETE_PROJECT",
    target: "Old Portfolio Site",
    timestamp: "2024-04-03T07:00:00"
  },
  {
    id: 1010,
    user: "Sophie Martin",
    action: "SEND_MESSAGE",
    target: "Project Update Notification",
    timestamp: "2024-04-03T06:45:00"
  },
  {
    id: 1011,
    user: "Admin",
    action: "UPDATE_USER",
    target: "Client Role Change",
    timestamp: "2024-04-03T06:20:00",
    details: { old: "USER", new: "CLIENT" }
  },
  {
    id: 1012,
    user: "James Taylor",
    action: "CREATE_PROJECT",
    target: "Corporate Dashboard",
    timestamp: "2024-04-03T06:00:00"
  },
  {
    id: 1013,
    user: "Anna Rodriguez",
    action: "LOGIN",
    target: "User Portal",
    timestamp: "2024-04-03T05:30:00"
  },
  {
    id: 1014,
    user: "System",
    action: "BACKUP",
    target: "Database Backup",
    timestamp: "2024-04-03T05:00:00"
  },
  {
    id: 1015,
    user: "Robert Chen",
    action: "UPDATE_PROJECT",
    target: "API Integration",
    timestamp: "2024-04-03T04:30:00",
    details: { old: "Testing", new: "Production" }
  },
  {
    id: 1016,
    user: "Lisa Anderson",
    action: "DELETE_MESSAGE",
    target: "Spam Report",
    timestamp: "2024-04-03T04:00:00"
  },
  {
    id: 1017,
    user: "Admin",
    action: "CREATE_USER",
    target: "New Admin Account",
    timestamp: "2024-04-03T03:30:00"
  },
  {
    id: 1018,
    user: "Maria Garcia",
    action: "SEND_MESSAGE",
    target: "Welcome Email",
    timestamp: "2024-04-03T03:00:00"
  },
  {
    id: 1019,
    user: "System",
    action: "UPDATE_SETTINGS",
    target: "Security Configuration",
    timestamp: "2024-04-03T02:30:00",
    details: { old: "2FA: Disabled", new: "2FA: Enabled" }
  },
  {
    id: 1020,
    user: "John Smith",
    action: "LOGOUT",
    target: "User Portal",
    timestamp: "2024-04-03T02:00:00"
  }
];

const AdminLogs: React.FC = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<ActivityLog[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAction, setSelectedAction] = useState<string>('ALL');
  const [selectedLog, setSelectedLog] = useState<ActivityLog | null>(null);
  const [showDetails, setShowDetails] = useState(false);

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

    // Sort logs by timestamp (newest first)
    const sortedLogs = [...mockLogs].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    setLogs(sortedLogs);
    setFilteredLogs(sortedLogs);
  }, [navigate]);

  // Real-time simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const actions = ['LOGIN', 'LOGOUT', 'UPDATE_SETTINGS', 'BACKUP', 'SEND_MESSAGE'];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      
      const newLog: ActivityLog = {
        id: Date.now(),
        user: "System",
        action: randomAction,
        target: "Background process",
        timestamp: new Date().toISOString()
      };

      setLogs(prev => [newLog, ...prev]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    filterLogs();
  }, [searchTerm, selectedAction, logs]);

  const filterLogs = () => {
    let filtered = logs.filter(log => {
      const matchesSearch = 
        searchTerm === '' ||
        log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.target.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesAction = selectedAction === 'ALL' || log.action === selectedAction;
      
      return matchesSearch && matchesAction;
    });
    
    setFilteredLogs(filtered);
  };

  const getActionStyle = (action: string) => {
    const styles: { [key: string]: { color: string; bg: string; icon: string } } = {
      'CREATE_PROJECT': { color: '#00ff00', bg: 'rgba(0, 255, 0, 0.1)', icon: '🟢' },
      'CREATE_USER': { color: '#00ff00', bg: 'rgba(0, 255, 0, 0.1)', icon: '🟢' },
      'UPDATE_PROJECT': { color: '#007bff', bg: 'rgba(0, 123, 255, 0.1)', icon: '🔵' },
      'UPDATE_USER': { color: '#007bff', bg: 'rgba(0, 123, 255, 0.1)', icon: '🔵' },
      'UPDATE_SETTINGS': { color: '#007bff', bg: 'rgba(0, 123, 255, 0.1)', icon: '🔵' },
      'DELETE_PROJECT': { color: '#ff0000', bg: 'rgba(255, 0, 0, 0.1)', icon: '🔴' },
      'DELETE_USER': { color: '#ff0000', bg: 'rgba(255, 0, 0, 0.1)', icon: '🔴' },
      'DELETE_MESSAGE': { color: '#ff0000', bg: 'rgba(255, 0, 0, 0.1)', icon: '🔴' },
      'LOGIN': { color: '#9b59b6', bg: 'rgba(155, 89, 182, 0.1)', icon: '🟣' },
      'LOGOUT': { color: '#9b59b6', bg: 'rgba(155, 89, 182, 0.1)', icon: '🟣' },
      'SEND_MESSAGE': { color: '#ffa500', bg: 'rgba(255, 165, 0, 0.1)', icon: '🟡' },
      'BACKUP': { color: '#17a2b8', bg: 'rgba(23, 162, 184, 0.1)', icon: '💾' }
    };
    
    return styles[action] || { color: '#6E5A60', bg: 'rgba(110, 90, 96, 0.1)', icon: '⚪' };
  };

  const handleViewDetails = (log: ActivityLog) => {
    setSelectedLog(log);
    setShowDetails(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedLog(null);
  };

  const uniqueActions = Array.from(new Set(logs.map(log => log.action)));

  return (
    <div>
      <div className="admin-topbar">
        <h1>Activity Logs</h1>
      </div>

      {/* Search and Filters */}
      <div className="data-table-container">
        <div className="data-table-header">
          <h3>System Activity</h3>
          <div style={{
            display: "flex",
            gap: "12px",
            alignItems: "center",
            flexWrap: "wrap"
          }}>
            <input
              type="text"
              placeholder="Search by user or target..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                height: "40px",
                padding: "0 12px",
                borderRadius: "8px",
                border: "1px solid #E7DADF",
                outline: "none",
                fontSize: "14px",
                width: "240px",
                backgroundColor: "#F3E9EC",
                color: "#2B0F14",
                transition: "border-color 0.3s ease"
              }}
              onFocus={(e) => e.target.style.borderColor = "#C81D3A"}
              onBlur={(e) => e.target.style.borderColor = "#E7DADF"}
            />
            <select
              value={selectedAction}
              onChange={(e) => setSelectedAction(e.target.value)}
              style={{
                height: "40px",
                padding: "0 12px",
                borderRadius: "8px",
                border: "1px solid #E7DADF",
                outline: "none",
                fontSize: "14px",
                width: "200px",
                backgroundColor: "#F3E9EC",
                color: "#2B0F14",
                cursor: "pointer"
              }}
            >
              <option value="ALL">All Actions</option>
              {uniqueActions.map(action => (
                <option key={action} value={action}>{action}</option>
              ))}
            </select>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Log ID</th>
              <th>User</th>
              <th>Action</th>
              <th>Target</th>
              <th>Timestamp</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log) => {
                const style = getActionStyle(log.action);
                return (
                  <tr key={log.id}>
                    <td><strong>#{log.id}</strong></td>
                    <td>{log.user}</td>
                    <td>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        backgroundColor: style.bg,
                        color: style.color,
                        fontSize: '0.875rem',
                        fontWeight: '600'
                      }}>
                        <span>{style.icon}</span>
                        {log.action}
                      </span>
                    </td>
                    <td style={{
                      maxWidth: '250px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {log.target || 'N/A'}
                    </td>
                    <td>{new Date(log.timestamp).toLocaleString()}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn-icon btn-view"
                          onClick={() => handleViewDetails(log)}
                          title="View Details"
                        >
                          👁️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>
                  No activity logs found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Details Modal */}
      {showDetails && selectedLog && (
        <div className="modal-overlay" onClick={handleCloseDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Activity Log Details</h2>
              <button className="modal-close" onClick={handleCloseDetails}>
                ✕
              </button>
            </div>
            <div style={{ padding: '1rem 0' }}>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Log ID:</strong> #{selectedLog.id}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>User:</strong> {selectedLog.user}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Action:</strong>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  backgroundColor: getActionStyle(selectedLog.action).bg,
                  color: getActionStyle(selectedLog.action).color,
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  marginLeft: '8px'
                }}>
                  <span>{getActionStyle(selectedLog.action).icon}</span>
                  {selectedLog.action}
                </span>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Target:</strong> {selectedLog.target || 'N/A'}
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Timestamp:</strong> {new Date(selectedLog.timestamp).toLocaleString()}
              </div>
              {selectedLog.details && (
                <div style={{
                  marginTop: '1.5rem',
                  padding: '1rem',
                  backgroundColor: '#F5EFF1',
                  borderRadius: '8px'
                }}>
                  <strong>Change Details:</strong>
                  <div style={{ marginTop: '0.5rem' }}>
                    {selectedLog.details.old && (
                      <div style={{ marginBottom: '0.5rem' }}>
                        <span style={{ color: '#8C7A80' }}>Old:</span> {selectedLog.details.old}
                      </div>
                    )}
                    {selectedLog.details.new && (
                      <div>
                        <span style={{ color: '#8C7A80' }}>New:</span> {selectedLog.details.new}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLogs;