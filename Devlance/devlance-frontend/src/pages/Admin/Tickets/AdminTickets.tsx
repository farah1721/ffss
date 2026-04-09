import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { supportService } from '../../../services/api';
import '../Admin.css';
import './AdminTickets.css';

interface SupportTicket {
  id: number;
  userName: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt: string;
}

interface TicketMessage {
  id: number;
  ticketId: number;
  content: string;
  sender: string;
  timestamp: string;
}

const AdminTickets: React.FC = () => {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<SupportTicket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [messages, setMessages] = useState<TicketMessage[]>([]);
  const [replyInput, setReplyInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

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

    loadTickets();
  }, [navigate]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    filterTickets();
  }, [tickets, statusFilter, priorityFilter]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadTickets = async () => {
    console.log('🎫 Loading support tickets...');
    try {
      setLoading(true);
      const response = await supportService.getAllTickets();
      console.log('✅ Tickets loaded:', response.data.length);
      setTickets(response.data || []);

      if (response.data && response.data.length > 0) {
        setSelectedTicket(response.data[0]);
        loadMessages(response.data[0].id);
      }
    } catch (error: any) {
      console.error('❌ Error loading tickets:', error);
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  const filterTickets = () => {
    let filtered = [...tickets];

    if (statusFilter !== 'ALL') {
      filtered = filtered.filter(t => t.status === statusFilter);
    }

    if (priorityFilter !== 'ALL') {
      filtered = filtered.filter(t => t.priority === priorityFilter);
    }

    setFilteredTickets(filtered);
  };

  const loadMessages = async (ticketId: number) => {
    console.log('💬 Loading messages for ticket:', ticketId);
    try {
      const response = await supportService.getMessages(ticketId);
      console.log('✅ Messages loaded:', response.data.length);
      setMessages(response.data || []);
    } catch (error: any) {
      console.error('❌ Error loading messages:', error);
      setMessages([]);
    }
  };

  const handleTicketClick = (ticket: SupportTicket) => {
    console.log('👁️ Viewing ticket:', ticket.id);
    setSelectedTicket(ticket);
    loadMessages(ticket.id);
  };

  const handleReply = async () => {
    if (!replyInput.trim() || !selectedTicket || sending) return;

    console.log('📤 Sending reply...');
    setSending(true);
    try {
      const response = await supportService.sendMessage({
        ticketId: selectedTicket.id,
        content: replyInput,
        sender: 'ADMIN'
      });

      console.log('✅ Reply sent');
      setMessages(prev => [...prev, response.data]);

      setTickets(prev =>
        prev.map(t =>
          t.id === selectedTicket.id
            ? { ...t, updatedAt: new Date().toISOString() }
            : t
        )
      );

      setReplyInput('');
    } catch (error: any) {
      console.error('❌ Error sending reply:', error);
      alert('Failed to send reply');
    } finally {
      setSending(false);
    }
  };

  const handleStatusChange = async (ticket: SupportTicket, status: string) => {
    console.log(`🔄 Changing status to: ${status}`);
    try {
      await supportService.updateStatus(ticket.id, status);
      console.log('✅ Status updated');

      setTickets(prev =>
        prev.map(t =>
          t.id === ticket.id ? { ...t, status } : t
        )
      );

      if (selectedTicket?.id === ticket.id) {
        setSelectedTicket(prev => prev ? { ...prev, status } : null);
      }
    } catch (error: any) {
      console.error('❌ Error updating status:', error);
      alert('Failed to update status');
    }
  };

  const handlePriorityChange = async (ticket: SupportTicket, priority: string) => {
    console.log(`🔄 Changing priority to: ${priority}`);
    try {
      await supportService.updatePriority(ticket.id, priority);
      console.log('✅ Priority updated');

      setTickets(prev =>
        prev.map(t =>
          t.id === ticket.id ? { ...t, priority } : t
        )
      );

      if (selectedTicket?.id === ticket.id) {
        setSelectedTicket(prev => prev ? { ...prev, priority } : null);
      }
    } catch (error: any) {
      console.error('❌ Error updating priority:', error);
      alert('Failed to update priority');
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));

    if (hours < 24) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getStatusClass = (status: string) => {
    const map: { [key: string]: string } = {
      OPEN: 'status-open',
      IN_PROGRESS: 'status-in-progress',
      RESOLVED: 'status-resolved'
    };
    return map[status] || 'status-open';
  };

  const getPriorityClass = (priority: string) => {
    const map: { [key: string]: string } = {
      LOW: 'priority-low',
      MEDIUM: 'priority-medium',
      HIGH: 'priority-high',
      URGENT: 'priority-urgent'
    };
    return map[priority] || 'priority-medium';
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
        <h1>Support Tickets</h1>
        <div className="admin-actions">
          <span style={{ color: 'var(--text-muted)' }}>
            {tickets.filter(t => t.status === 'OPEN').length} open tickets
          </span>
        </div>
      </div>

      <div className="support-container">
        {/* Left Side - Tickets List */}
        <div className="tickets-list">
          <div className="tickets-list-header">
            <h3>Tickets ({filteredTickets.length})</h3>
            <div className="tickets-filter">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">All Status</option>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
              </select>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="ALL">All Priority</option>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </select>
            </div>
          </div>
          <div className="tickets-list-body">
            {filteredTickets.length > 0 ? (
              filteredTickets.map(ticket => (
                <div
                  key={ticket.id}
                  className={`ticket-item ${selectedTicket?.id === ticket.id ? 'active' : ''}`}
                  onClick={() => handleTicketClick(ticket)}
                >
                  <div className="ticket-item-header">
                    <span className="ticket-id">#{ticket.id}</span>
                    <span className="ticket-time">{formatTime(ticket.updatedAt)}</span>
                  </div>
                  <div className="ticket-user">{ticket.userName}</div>
                  <div className="ticket-title">{ticket.title}</div>
                  <div className="ticket-badges">
                    <span className={`badge ${getStatusClass(ticket.status)}`}>
                      {ticket.status.replace('_', ' ')}
                    </span>
                    <span className={`badge ${getPriorityClass(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">No tickets found</div>
            )}
          </div>
        </div>

        {/* Right Side - Ticket Details */}
        <div className="ticket-details">
          {selectedTicket ? (
            <>
              <div className="ticket-details-header">
                <div className="ticket-details-title">
                  <h3>{selectedTicket.title}</h3>
                </div>
                <div className="ticket-controls">
                  <select
                    value={selectedTicket.status}
                    onChange={(e) => handleStatusChange(selectedTicket, e.target.value)}
                  >
                    <option value="OPEN">Open</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="RESOLVED">Resolved</option>
                  </select>
                  <select
                    value={selectedTicket.priority}
                    onChange={(e) => handlePriorityChange(selectedTicket, e.target.value)}
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>
                  </select>
                </div>
                <div className="ticket-meta">
                  <span>👤 {selectedTicket.userName}</span>
                  <span>📅 {new Date(selectedTicket.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="ticket-description">
                <p>{selectedTicket.description}</p>
              </div>

              <div className="ticket-messages">
                {messages.length > 0 ? (
                  messages.map(msg => (
                    <div
                      key={msg.id}
                      className={`ticket-message ${msg.sender.toLowerCase()}`}
                    >
                      <div className="message-content">{msg.content}</div>
                      <div className="message-time">
                        {new Date(msg.timestamp).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">No messages yet. Start the conversation!</div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="ticket-reply">
                <input
                  type="text"
                  placeholder="Type your reply..."
                  value={replyInput}
                  onChange={(e) => setReplyInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleReply()}
                  disabled={sending}
                />
                <button
                  onClick={handleReply}
                  disabled={!replyInput.trim() || sending}
                >
                  {sending ? '⏳' : '📤'}
                </button>
              </div>
            </>
          ) : (
            <div className="empty-ticket-state">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎫</div>
              <h3>Select a ticket to view details</h3>
              <p style={{ color: '#8C7A80' }}>Choose a ticket from the list to start managing</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminTickets;
