import React, { useState, useEffect, useRef } from 'react';
import { messageService } from '../../../services/api';
import '../../../pages/Developer/pages/DeveloperMessages.css';

interface Message {
  id: number;
  senderId: number;
  senderName: string;
  receiverId: number;
  receiverName: string;
  projectId: number;
  projectTitle: string;
  content: string;
  createdAt: string;
}

interface Conversation {
  projectId: number;
  projectTitle: string;
  otherUserId: number;
  otherUserName: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

const ClientMessages: React.FC = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation.projectId);
    }
  }, [selectedConversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchConversations = async () => {
    try {
      const response = await messageService.getConversations();
      setConversations(response.data);
      if (response.data.length > 0 && !selectedConversation) {
        setSelectedConversation(response.data[0]);
      }
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (projectId: number) => {
    try {
      const response = await messageService.getProjectMessages(projectId);
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim() || !selectedConversation) return;

    setSending(true);
    try {
      const response = await messageService.sendMessage({
        receiverId: selectedConversation.otherUserId,
        projectId: selectedConversation.projectId,
        content: input.trim()
      });

      setMessages([...messages, response.data]);
      setInput('');
      
      // Update conversation list
      fetchConversations();
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  if (loading) {
    return (
      <div className="messages-loading">
        <div className="spinner"></div>
        <p>Loading conversations...</p>
      </div>
    );
  }

  return (
    <div className="developer-messages">
      <div className="messages-header">
        <h1>Messages</h1>
        <p>Chat with developers about your projects</p>
      </div>

      <div className="messages-container">
        {/* Left Panel - Conversations List */}
        <div className="conversations-panel">
          <div className="conversations-header">
            <h2>Conversations</h2>
            <span className="conversations-count">{conversations.length}</span>
          </div>

          <div className="conversations-list">
            {conversations.length === 0 ? (
              <div className="empty-conversations">
                <span className="empty-icon">💬</span>
                <p>No conversations yet</p>
                <small>Post projects to start chatting with developers</small>
              </div>
            ) : (
              conversations.map((conversation) => (
                <div
                  key={conversation.projectId}
                  className={`conversation-item ${selectedConversation?.projectId === conversation.projectId ? 'active' : ''}`}
                  onClick={() => setSelectedConversation(conversation)}
                >
                  <div className="conversation-avatar">
                    {conversation.otherUserName.charAt(0).toUpperCase()}
                  </div>
                  <div className="conversation-info">
                    <div className="conversation-top">
                      <h3>{conversation.otherUserName}</h3>
                      <span className="conversation-time">{formatDate(conversation.lastMessageTime)}</span>
                    </div>
                    <div className="conversation-bottom">
                      <p className="conversation-project">{conversation.projectTitle}</p>
                      <p className="conversation-preview">{conversation.lastMessage}</p>
                    </div>
                  </div>
                  {conversation.unreadCount > 0 && (
                    <div className="unread-badge">{conversation.unreadCount}</div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Panel - Chat Window */}
        <div className="chat-panel">
          {selectedConversation ? (
            <>
              <div className="chat-header">
                <div className="chat-header-info">
                  <div className="chat-avatar">
                    {selectedConversation.otherUserName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2>{selectedConversation.otherUserName}</h2>
                    <p>{selectedConversation.projectTitle}</p>
                  </div>
                </div>
              </div>

              <div className="chat-messages">
                {messages.length === 0 ? (
                  <div className="empty-chat">
                    <span className="empty-icon">💬</span>
                    <p>Start the conversation</p>
                    <small>Send a message to begin chatting</small>
                  </div>
                ) : (
                  messages.map((message) => (
                    <div
                      key={message.id}
                      className={`message-row ${message.senderId === currentUser.id ? 'message-sent' : 'message-received'}`}
                    >
                      {message.senderId !== currentUser.id && (
                        <div className="message-avatar">
                          {message.senderName.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="message-bubble">
                        <p>{message.content}</p>
                        <span className="message-time">{formatTime(message.createdAt)}</span>
                      </div>
                      {message.senderId === currentUser.id && (
                        <div className="message-avatar">
                          {message.senderName.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="chat-input-area">
                <input
                  type="text"
                  className="chat-input"
                  placeholder="Type your message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={sending}
                />
                <button
                  className="chat-send-btn"
                  onClick={handleSendMessage}
                  disabled={!input.trim() || sending}
                >
                  {sending ? '...' : '📤'}
                </button>
              </div>
            </>
          ) : (
            <div className="no-conversation-selected">
              <span className="empty-icon">💬</span>
              <p>Select a conversation to start chatting</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientMessages;
