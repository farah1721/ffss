import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { chatLeadService } from '../../../services/api';
import '../Admin.css';
import './ChatLeads.css';

interface Lead {
  id: number;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  status: 'NEW' | 'IN_PROGRESS' | 'CLOSED';
  lastMessage?: string;
  updatedAt: string;
  createdAt: string;
}

interface Message {
  id: number;
  leadId: number;
  content: string;
  sender: 'ADMIN' | 'CLIENT';
  timestamp: string;
}

const AdminChatLeads: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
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

    loadLeads();
  }, [navigate]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadLeads = async () => {
    try {
      const response = await chatLeadService.getAll();
      const apiLeads = response.data || [];
      setLeads(apiLeads);
      
      if (apiLeads.length > 0) {
        setSelectedLead(apiLeads[0]);
        loadMessages(apiLeads[0].id);
      }
    } catch (error) {
      console.error('Error loading leads:', error);
      setLeads([]);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (leadId: number) => {
    try {
      const response = await chatLeadService.getMessages(leadId);
      setMessages(response.data || []);
    } catch (error) {
      console.error('Error loading messages:', error);
      setMessages([]);
    }
  };

  const handleLeadClick = (lead: Lead) => {
    setSelectedLead(lead);
    loadMessages(lead.id);
  };

  const handleSend = async () => {
    if (!messageInput.trim() || !selectedLead || sending) return;

    setSending(true);
    try {
      const response = await chatLeadService.sendMessage({
        leadId: selectedLead.id,
        content: messageInput,
        sender: 'ADMIN'
      });

      setMessages(prev => [...prev, response.data]);
      
      setLeads(prev =>
        prev.map(l =>
          l.id === selectedLead.id
            ? { ...l, lastMessage: messageInput, updatedAt: new Date().toISOString() }
            : l
        )
      );

      setSelectedLead(prev => prev ? { ...prev, lastMessage: messageInput } : null);
      setMessageInput('');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const handleStatusChange = async (lead: Lead, status: string) => {
    try {
      await chatLeadService.updateStatus(lead.id, status);

      setLeads(prev =>
        prev.map(l =>
          l.id === lead.id ? { ...l, status: status as any } : l
        )
      );

      if (selectedLead?.id === lead.id) {
        setSelectedLead(prev => prev ? { ...prev, status: status as any } : null);
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      NEW: { label: 'New', color: '#00c853', bg: 'rgba(0, 200, 83, 0.1)' },
      IN_PROGRESS: { label: 'In Progress', color: '#2196F3', bg: 'rgba(33, 150, 243, 0.1)' },
      CLOSED: { label: 'Closed', color: '#808080', bg: 'rgba(128, 128, 128, 0.1)' }
    };
    const badge = badges[status as keyof typeof badges] || badges.NEW;
    return (
      <span style={{
        padding: '0.25rem 0.75rem',
        borderRadius: '20px',
        fontSize: '0.75rem',
        fontWeight: 600,
        color: badge.color,
        background: badge.bg
      }}>
        {badge.label}
      </span>
    );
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
        <h1>Chat Leads</h1>
        <div className="admin-actions">
          <span style={{ color: 'var(--text-muted)' }}>
            {leads.filter(l => l.status === 'NEW').length} new leads
          </span>
        </div>
      </div>

      <div className="chat-crm-container">
        <div className="leads-list">
          <div className="leads-list-header">
            <h3>Leads ({leads.length})</h3>
          </div>
          <div className="leads-list-body">
            {leads.length > 0 ? (
              leads.map(lead => (
                <div
                  key={lead.id}
                  className={`lead-item ${selectedLead?.id === lead.id ? 'active' : ''}`}
                  onClick={() => handleLeadClick(lead)}
                >
                  <div className="lead-item-header">
                    <div className="lead-name">{lead.name}</div>
                    <div className="lead-time">{formatTime(lead.updatedAt)}</div>
                  </div>
                  <div className="lead-preview">
                    {lead.lastMessage || lead.message || 'No messages yet'}
                  </div>
                  <div className="lead-item-footer">
                    {getStatusBadge(lead.status)}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">No leads found</div>
            )}
          </div>
        </div>

        <div className="chat-box">
          {selectedLead ? (
            <>
              <div className="chat-header">
                <div>
                  <h3>{selectedLead.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: '#8C7A80' }}>
                    {selectedLead.email}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <select
                    value={selectedLead.status}
                    onChange={(e) => handleStatusChange(selectedLead, e.target.value)}
                    style={{
                      padding: '0.5rem 0.75rem',
                      border: '1px solid #E9DDE2',
                      borderRadius: '8px',
                      background: '#FFFFFF',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      fontWeight: 500
                    }}
                  >
                    <option value="NEW">New</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                </div>
              </div>

              <div className="chat-messages">
                {messages.length > 0 ? (
                  messages.map(msg => (
                    <div
                      key={msg.id}
                      className={`message ${msg.sender === 'ADMIN' ? 'message-admin' : 'message-client'}`}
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

              <div className="chat-input">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  disabled={sending}
                />
                <button
                  onClick={handleSend}
                  disabled={!messageInput.trim() || sending}
                  className="btn-send"
                >
                  {sending ? '⏳' : '📤'}
                </button>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</div>
              <h3>Select a lead to view conversation</h3>
              <p style={{ color: '#8C7A80' }}>Choose a lead from the list to start chatting</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminChatLeads;
