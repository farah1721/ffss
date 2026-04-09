import React, { useState, useEffect, useRef } from 'react';
import './UserPages.css';

interface Message {
  id: number;
  sender: 'USER' | 'ADMIN';
  name: string;
  content: string;
  time: string;
}

const UserMessages: React.FC = () => {
  console.log('UserMessages component rendered');

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'ADMIN',
      name: 'Admin Support',
      content: 'Hello Sarah! Welcome to Devlance. How can we help you today?',
      time: '4/3/2026, 10:00 AM'
    },
    {
      id: 2,
      sender: 'USER',
      name: 'Sarah Johnson',
      content: 'Hi! I need an update on my E-commerce Website project.',
      time: '4/3/2026, 10:02 AM'
    },
    {
      id: 3,
      sender: 'ADMIN',
      name: 'Admin Support',
      content: 'Your project is 70% complete. Payment integration is in progress.',
      time: '4/3/2026, 10:05 AM'
    },
    {
      id: 4,
      sender: 'USER',
      name: 'Sarah Johnson',
      content: 'That\'s great! When can I expect the final delivery?',
      time: '4/3/2026, 10:08 AM'
    },
    {
      id: 5,
      sender: 'ADMIN',
      name: 'Admin Support',
      content: 'Based on current progress, we estimate completion by next Friday. We\'ll keep you updated!',
      time: '4/3/2026, 10:10 AM'
    }
  ]);

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  console.log('Current messages count:', messages.length);
  console.log('Current input:', input);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    console.log('Messages updated, scrolling to bottom');
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    console.log('handleSend called with input:', input);
    
    if (!input.trim()) {
      console.log('Input is empty, not sending');
      return;
    }

    const newMessage: Message = {
      id: Date.now(),
      sender: 'USER',
      name: 'You',
      content: input.trim(),
      time: new Date().toLocaleString()
    };

    console.log('Creating new message:', newMessage);
    
    setMessages(prevMessages => {
      const updated = [...prevMessages, newMessage];
      console.log('Updated messages:', updated);
      return updated;
    });
    
    setInput('');
    console.log('Input cleared');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    console.log('Input changed:', value);
    setInput(value);
  };

  return (
    <div className="user-messages-page">
      <div className="messages-page-header">
        <div>
          <h1>Messages</h1>
          <p className="messages-subtitle">Chat with admin support</p>
        </div>
        <div className="support-status">
          <span className="status-indicator"></span>
          <span className="status-text">Support Online</span>
        </div>
      </div>

      <div className="chat-card">
        <div className="chat-messages-container">
          {messages.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6E5A60' }}>
              No messages yet. Start a conversation!
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`chat-message-row ${message.sender === 'USER' ? 'message-user' : 'message-admin'}`}
              >
                {message.sender === 'ADMIN' && (
                  <div className="message-avatar admin-avatar">
                    <span>👨💼</span>
                  </div>
                )}
                
                <div className="message-bubble-wrapper">
                  <div className="message-sender-info">
                    <span className="sender-name">{message.name}</span>
                  </div>
                  <div className={`message-bubble ${message.sender === 'USER' ? 'bubble-user' : 'bubble-admin'}`}>
                    <p>{message.content}</p>
                  </div>
                  <div className="message-time">
                    <span>{message.time}</span>
                  </div>
                </div>

                {message.sender === 'USER' && (
                  <div className="message-avatar user-avatar">
                    <span>👩</span>
                  </div>
                )}
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-container">
          <input
            type="text"
            className="chat-input-field"
            placeholder="Type your message..."
            value={input}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
          />
          <button
            className="chat-send-button"
            onClick={handleSend}
            disabled={!input.trim()}
          >
            <span className="send-text">Send</span>
            <span className="send-icon">📤</span>
          </button>
        </div>
      </div>

      {/* Debug info - remove in production */}
      <div style={{ 
        position: 'fixed', 
        bottom: '10px', 
        right: '10px', 
        background: 'rgba(0,0,0,0.8)', 
        color: 'white', 
        padding: '10px', 
        borderRadius: '5px',
        fontSize: '12px',
        zIndex: 9999
      }}>
        <div>Messages: {messages.length}</div>
        <div>Input: "{input}"</div>
        <div>Input length: {input.length}</div>
      </div>
    </div>
  );
};

export default UserMessages;
