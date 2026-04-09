import React, { useState } from 'react';
import './UserPages.css';

interface Ticket {
  id: number;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  category: string;
  createdAt: string;
  updatedAt: string;
}

const UserSupport: React.FC = () => {
  const [tickets] = useState<Ticket[]>([
    {
      id: 1001,
      title: 'Payment not reflecting in account',
      description: 'I made a payment 2 days ago but it\'s not showing in my transaction history',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      category: 'Billing',
      createdAt: '2024-01-28T10:30:00',
      updatedAt: '2024-01-28T14:20:00'
    },
    {
      id: 1002,
      title: 'Need project deadline extension',
      description: 'Requesting 1 week extension for E-commerce project due to additional requirements',
      status: 'OPEN',
      priority: 'MEDIUM',
      category: 'Project',
      createdAt: '2024-01-29T09:15:00',
      updatedAt: '2024-01-29T09:15:00'
    },
    {
      id: 1003,
      title: 'Unable to upload files',
      description: 'Getting error when trying to upload design files to project',
      status: 'RESOLVED',
      priority: 'LOW',
      category: 'Technical',
      createdAt: '2024-01-25T16:45:00',
      updatedAt: '2024-01-26T11:30:00'
    },
    {
      id: 1004,
      title: 'Question about service fees',
      description: 'Need clarification on the platform service fee structure',
      status: 'CLOSED',
      priority: 'LOW',
      category: 'General',
      createdAt: '2024-01-20T13:20:00',
      updatedAt: '2024-01-21T10:00:00'
    }
  ]);

  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [showNewTicket, setShowNewTicket] = useState(false);

  const getStatusBadge = (status: string) => {
    const badges: any = {
      OPEN: { class: 'ticket-status-open', text: 'Open' },
      IN_PROGRESS: { class: 'ticket-status-progress', text: 'In Progress' },
      RESOLVED: { class: 'ticket-status-resolved', text: 'Resolved' },
      CLOSED: { class: 'ticket-status-closed', text: 'Closed' }
    };
    return badges[status] || badges.OPEN;
  };

  const getPriorityBadge = (priority: string) => {
    const badges: any = {
      LOW: { class: 'priority-low', text: 'Low' },
      MEDIUM: { class: 'priority-medium', text: 'Medium' },
      HIGH: { class: 'priority-high', text: 'High' },
      URGENT: { class: 'priority-urgent', text: 'Urgent' }
    };
    return badges[priority] || badges.LOW;
  };

  return (
    <div className="user-support">
      <div className="page-header">
        <div>
          <h1>Support Tickets</h1>
          <p className="subtitle">Get help from our support team</p>
        </div>
        <button className="btn-primary" onClick={() => setShowNewTicket(true)}>
          + New Ticket
        </button>
      </div>

      <div className="support-stats">
        <div className="support-stat">
          <span className="stat-icon">🎫</span>
          <div>
            <div className="stat-number">{tickets.length}</div>
            <div className="stat-label">Total Tickets</div>
          </div>
        </div>
        <div className="support-stat">
          <span className="stat-icon">⏳</span>
          <div>
            <div className="stat-number">{tickets.filter(t => t.status === 'OPEN' || t.status === 'IN_PROGRESS').length}</div>
            <div className="stat-label">Active</div>
          </div>
        </div>
        <div className="support-stat">
          <span className="stat-icon">✅</span>
          <div>
            <div className="stat-number">{tickets.filter(t => t.status === 'RESOLVED').length}</div>
            <div className="stat-label">Resolved</div>
          </div>
        </div>
      </div>

      {tickets.length > 0 ? (
        <div className="tickets-list">
          {tickets.map(ticket => {
            const statusBadge = getStatusBadge(ticket.status);
            const priorityBadge = getPriorityBadge(ticket.priority);
            
            return (
              <div key={ticket.id} className="ticket-card" onClick={() => setSelectedTicket(ticket)}>
                <div className="ticket-card-header">
                  <div className="ticket-id">#{ticket.id}</div>
                  <div className="ticket-badges">
                    <span className={`badge ${statusBadge.class}`}>{statusBadge.text}</span>
                    <span className={`badge ${priorityBadge.class}`}>{priorityBadge.text}</span>
                  </div>
                </div>
                
                <h3 className="ticket-title">{ticket.title}</h3>
                <p className="ticket-description">{ticket.description}</p>
                
                <div className="ticket-meta">
                  <span className="ticket-category">
                    <span className="meta-icon">📂</span>
                    {ticket.category}
                  </span>
                  <span className="ticket-date">
                    <span className="meta-icon">📅</span>
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">🎫</div>
          <h3>No support tickets</h3>
          <p>You haven't created any support tickets yet</p>
          <button className="btn-primary" onClick={() => setShowNewTicket(true)}>Create Ticket</button>
        </div>
      )}

      {selectedTicket && (
        <div className="modal-overlay" onClick={() => setSelectedTicket(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Ticket #{selectedTicket.id}</h2>
              <button className="close-btn" onClick={() => setSelectedTicket(null)}>×</button>
            </div>
            <div className="modal-body">
              <div className="ticket-detail-badges">
                <span className={`badge ${getStatusBadge(selectedTicket.status).class}`}>
                  {getStatusBadge(selectedTicket.status).text}
                </span>
                <span className={`badge ${getPriorityBadge(selectedTicket.priority).class}`}>
                  {getPriorityBadge(selectedTicket.priority).text}
                </span>
              </div>
              <h3>{selectedTicket.title}</h3>
              <p className="ticket-detail-description">{selectedTicket.description}</p>
              <div className="ticket-detail-info">
                <div className="info-row">
                  <span className="info-label">Category:</span>
                  <span className="info-value">{selectedTicket.category}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Created:</span>
                  <span className="info-value">{new Date(selectedTicket.createdAt).toLocaleString()}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Last Updated:</span>
                  <span className="info-value">{new Date(selectedTicket.updatedAt).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserSupport;
