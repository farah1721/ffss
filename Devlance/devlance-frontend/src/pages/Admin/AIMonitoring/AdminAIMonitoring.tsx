import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Admin.css';

const AdminAIMonitoring: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [aiStats, setAiStats] = useState({
    totalRequests: 1247,
    successfulRequests: 1198,
    failedRequests: 49,
    avgResponseTime: 1.2,
    modelsUsed: 3
  });

  const [aiLogs, setAiLogs] = useState([
    {
      id: 1,
      model: 'GPT-4',
      request: 'Generate product description',
      status: 'success',
      responseTime: 1.1,
      timestamp: new Date().toISOString(),
      tokens: 450
    },
    {
      id: 2,
      model: 'GPT-3.5',
      request: 'Summarize article',
      status: 'success',
      responseTime: 0.8,
      timestamp: new Date(Date.now() - 300000).toISOString(),
      tokens: 320
    },
    {
      id: 3,
      model: 'GPT-4',
      request: 'Code generation',
      status: 'error',
      responseTime: 0,
      timestamp: new Date(Date.now() - 600000).toISOString(),
      tokens: 0
    }
  ]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (!token || !user) {
      navigate('/login');
      return;
    }

    const userData = JSON.parse(user);
    if (!userData.role?.includes('ADMIN')) {
      navigate('/');
      return;
    }

    setLoading(false);
  }, [navigate]);

  const formatTime = (date: string) => {
    const d = new Date(date);
    const diff = Date.now() - d.getTime();
    const mins = Math.floor(diff / 60000);
    
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins} min ago`;
    return d.toLocaleTimeString();
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="admin-topbar">
        <h1>AI Monitoring</h1>
      </div>

        <div className="analytics-grid">
          <div className="analytics-card">
            <div className="analytics-card-header">
              <div>
                <div className="analytics-card-value">{aiStats.totalRequests}</div>
                <div className="analytics-card-label">Total Requests</div>
              </div>
              <div className="analytics-card-icon">🤖</div>
            </div>
          </div>

          <div className="analytics-card">
            <div className="analytics-card-header">
              <div>
                <div className="analytics-card-value">{aiStats.successfulRequests}</div>
                <div className="analytics-card-label">Successful</div>
              </div>
              <div className="analytics-card-icon">✅</div>
            </div>
          </div>

          <div className="analytics-card">
            <div className="analytics-card-header">
              <div>
                <div className="analytics-card-value">{aiStats.failedRequests}</div>
                <div className="analytics-card-label">Failed</div>
              </div>
              <div className="analytics-card-icon">❌</div>
            </div>
          </div>

          <div className="analytics-card">
            <div className="analytics-card-header">
              <div>
                <div className="analytics-card-value">{aiStats.avgResponseTime}s</div>
                <div className="analytics-card-label">Avg Response Time</div>
              </div>
              <div className="analytics-card-icon">⚡</div>
            </div>
          </div>

          <div className="analytics-card">
            <div className="analytics-card-header">
              <div>
                <div className="analytics-card-value">{aiStats.modelsUsed}</div>
                <div className="analytics-card-label">Models Used</div>
              </div>
              <div className="analytics-card-icon">🧠</div>
            </div>
          </div>
        </div>

        <div className="data-table-container">
          <div className="data-table-header">
            <h3>Recent AI Requests</h3>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Request</th>
                <th>Status</th>
                <th>Response Time</th>
                <th>Tokens</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {aiLogs.map((log) => (
                <tr key={log.id}>
                  <td>
                    <span className="badge badge-user">{log.model}</span>
                  </td>
                  <td>{log.request}</td>
                  <td>
                    <span className={`badge ${log.status === 'success' ? 'badge-new' : 'badge-read'}`}>
                      {log.status}
                    </span>
                  </td>
                  <td>{log.responseTime > 0 ? `${log.responseTime}s` : 'N/A'}</td>
                  <td>{log.tokens}</td>
                  <td>{formatTime(log.timestamp)}</td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>
    </div>
  );
};

export default AdminAIMonitoring;
