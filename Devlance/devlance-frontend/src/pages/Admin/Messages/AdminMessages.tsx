import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { contactService } from '../../../services/api';
import '../Admin.css';

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject?: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

const AdminMessages: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'read'>('all');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState<number | null>(null);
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

    loadMessages();
  }, [navigate]);

  useEffect(() => {
    filterMessages();
  }, [messages, searchTerm, statusFilter]);

  const loadMessages = async () => {
    console.log('📬 Loading contact messages...');
    try {
      setLoading(true);
      const response = await contactService.getAll();
      console.log('✅ Messages loaded:', response.data.length);
      setMessages(response.data || []);
    } catch (error: any) {
      console.error('❌ Error loading messages:', error);
      console.error('❌ Error details:', error.response?.data || error.message);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const filterMessages = () => {
    let filtered = [...messages];

    // Filter by status
    if (statusFilter === 'new') {
      filtered = filtered.filter(m => !m.isRead);
    } else if (statusFilter === 'read') {
      filtered = filtered.filter(m => m.isRead);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        m =>
          m.name.toLowerCase().includes(term) ||
          m.email.toLowerCase().includes(term) ||
          m.message.toLowerCase().includes(term) ||
          (m.subject && m.subject.toLowerCase().includes(term))
      );
    }

    setFilteredMessages(filtered);
  };

  const handleView = async (message: ContactMessage) => {
    console.log('👁️ Viewing message:', message.id);
    setSelectedMessage(message);
    
    // Automatically mark as read when viewing
    if (!message.isRead) {
      await markAsRead(message.id);
    }
  };

  const markAsRead = async (id: number) => {
    console.log('✅ Marking message as read:', id);
    try {
      await contactService.markAsRead(id);
      setMessages(messages.map(m => (m.id === id ? { ...m, isRead: true } : m)));
      if (selectedMessage?.id === id) {
        setSelectedMessage({ ...selectedMessage, isRead: true });
      }
      console.log('✅ Message marked as read');
    } catch (error: any) {
      console.error('❌ Error marking as read:', error);
      console.error('❌ Error details:', error.response?.data || error.message);
    }
  };

  const handleDeleteClick = (id: number) => {
    setMessageToDelete(id);
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    if (!messageToDelete) return;
    
    console.log('🗑️ Deleting message:', messageToDelete);
    try {
      await contactService.delete(messageToDelete);
      console.log('✅ Message deleted');
      setMessages(messages.filter(m => m.id !== messageToDelete));
      if (selectedMessage?.id === messageToDelete) {
        setSelectedMessage(null);
      }
      setShowDeleteConfirm(false);
      setMessageToDelete(null);
    } catch (error: any) {
      console.error('❌ Error deleting message:', error);
      console.error('❌ Error details:', error.response?.data || error.message);
      alert('Failed to delete message');
    }
  };

  const unreadCount = messages.filter(m => !m.isRead).length;
  const totalCount = messages.length;

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <>
      <div>
        <div className="admin-topbar">
          <h1>Contact Messages</h1>
          <div className="admin-actions">
            <span style={{ color: 'var(--text-muted)', marginRight: '1rem' }}>
              Total: {totalCount}
            </span>
            <span
              style={{
                padding: '0.5rem 1rem',
                background: unreadCount > 0 ? 'rgba(0, 200, 83, 0.1)' : 'rgba(128, 128, 128, 0.1)',
                color: unreadCount > 0 ? '#00c853' : '#808080',
                borderRadius: '8px',
                fontWeight: 600
              }}
            >
              {unreadCount} Unread
            </span>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="data-table-container" style={{ marginBottom: '1.5rem' }}>
          <div className="data-table-header">
            <div className="data-table-search">
              <input
                type="text"
                placeholder="Search by name, email, or message..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              style={{
                padding: '0.75rem 1rem',
                background: '#F5EFF1',
                border: '1px solid #E9DDE2',
                borderRadius: '8px',
                color: '#2B0F14',
                cursor: 'pointer'
              }}
            >
              <option value="all">All Messages</option>
              <option value="new">New Only</option>
              <option value="read">Read Only</option>
            </select>
          </div>
        </div>

        {/* Messages Table */}
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredMessages.length > 0 ? (
                filteredMessages.map((message) => (
                  <tr
                    key={message.id}
                    style={{
                      background: !message.isRead ? 'rgba(0, 200, 83, 0.05)' : 'transparent'
                    }}
                  >
                    <td style={{ fontWeight: !message.isRead ? 600 : 400 }}>
                      {message.id}
                    </td>
                    <td style={{ fontWeight: !message.isRead ? 600 : 400 }}>
                      {message.name}
                    </td>
                    <td>{message.email}</td>
                    <td>
                      <div
                        style={{
                          maxWidth: '300px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {message.message}
                      </div>
                    </td>
                    <td>
                      <span
                        className={`badge ${message.isRead ? 'badge-read' : 'badge-new'}`}
                      >
                        {message.isRead ? 'Read' : 'New'}
                      </span>
                    </td>
                    <td>
                      {new Date(message.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn-icon btn-view"
                          onClick={() => handleView(message)}
                          title="View"
                        >
                          👁️
                        </button>
                        {!message.isRead && (
                          <button
                            className="btn-icon"
                            onClick={() => markAsRead(message.id)}
                            title="Mark as Read"
                            style={{ color: '#00c853' }}
                          >
                            ✅
                          </button>
                        )}
                        <button
                          className="btn-icon btn-delete"
                          onClick={() => handleDeleteClick(message.id)}
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '2rem' }}>
                    {searchTerm || statusFilter !== 'all'
                      ? 'No messages match your filters'
                      : 'No messages found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Message Modal */}
      {selectedMessage && (
        <div className="modal-overlay" onClick={() => setSelectedMessage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Message Details</h2>
              <button className="modal-close" onClick={() => setSelectedMessage(null)}>
                ✕
              </button>
            </div>

            <div>
              <div className="form-group">
                <label style={{ fontWeight: 600, color: '#6E5A60', marginBottom: '0.5rem', display: 'block' }}>From</label>
                <p style={{ margin: 0, color: '#2B0F14' }}>
                  <strong>{selectedMessage.name}</strong>
                  <br />
                  <a href={`mailto:${selectedMessage.email}`} style={{ color: '#C81D3A' }}>
                    {selectedMessage.email}
                  </a>
                </p>
              </div>

              {selectedMessage.subject && (
                <div className="form-group">
                  <label style={{ fontWeight: 600, color: '#6E5A60', marginBottom: '0.5rem', display: 'block' }}>Subject</label>
                  <p style={{ margin: 0, color: '#2B0F14' }}>{selectedMessage.subject}</p>
                </div>
              )}

              <div className="form-group">
                <label style={{ fontWeight: 600, color: '#6E5A60', marginBottom: '0.5rem', display: 'block' }}>Message</label>
                <p
                  style={{
                    margin: 0,
                    whiteSpace: 'pre-wrap',
                    color: '#2B0F14',
                    background: '#F5EFF1',
                    padding: '1rem',
                    borderRadius: '8px',
                    lineHeight: 1.6
                  }}
                >
                  {selectedMessage.message}
                </p>
              </div>

              <div className="form-group">
                <label style={{ fontWeight: 600, color: '#6E5A60', marginBottom: '0.5rem', display: 'block' }}>Received</label>
                <p style={{ margin: 0, color: '#2B0F14' }}>
                  {new Date(selectedMessage.createdAt).toLocaleString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>

              <div className="form-group">
                <label style={{ fontWeight: 600, color: '#6E5A60', marginBottom: '0.5rem', display: 'block' }}>Status</label>
                <span className={`badge ${selectedMessage.isRead ? 'badge-read' : 'badge-new'}`}>
                  {selectedMessage.isRead ? 'Read' : 'New'}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                {!selectedMessage.isRead && (
                  <button
                    className="btn btn-primary"
                    onClick={() => markAsRead(selectedMessage.id)}
                    style={{ flex: 1, background: '#00c853' }}
                  >
                    ✅ Mark as Read
                  </button>
                )}
                <button
                  className="btn btn-primary"
                  onClick={() => setSelectedMessage(null)}
                  style={{ flex: 1 }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div
            className="modal-content"
            style={{ maxWidth: '400px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Confirm Delete</h2>
              <button className="modal-close" onClick={() => setShowDeleteConfirm(false)}>
                ✕
              </button>
            </div>

            <p style={{ marginBottom: '1.5rem', color: '#6E5A60' }}>
              Are you sure you want to delete this message? This action cannot be undone.
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                className="btn"
                onClick={() => setShowDeleteConfirm(false)}
                style={{ flex: 1, background: '#E9DDE2', color: '#2B0F14' }}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={handleDeleteConfirm}
                style={{ flex: 1, background: '#F44336' }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminMessages;