import React, { useState, useEffect, useRef } from 'react';
import { chatLeadService } from '../../services/api';
import './ChatAssistant.css';

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
  options?: string[];
}

const ChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationState, setConversationState] = useState<'greeting' | 'service' | 'info' | 'pricing' | 'complete'>('greeting');
  const [leadData, setLeadData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: ''
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage(
        "Hi! I'm Devvy, your digital assistant! 🤖 I'm here to help you find the perfect solution for your project. What brings you here today?",
        [
          "Tell me about your services",
          "I need a website",
          "Mobile app development",
          "Get pricing estimate"
        ]
      );
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addBotMessage = (text: string, options?: string[]) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        text,
        sender: 'bot',
        timestamp: new Date(),
        options
      }]);
      setIsTyping(false);
    }, 1000);
  };

  const addUserMessage = (text: string) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date()
    }]);
  };

  const handleServiceInquiry = (service: string) => {
    addUserMessage(service);
    setLeadData(prev => ({ ...prev, service }));

    const responses: { [key: string]: string } = {
      "Tell me about your services": "We offer comprehensive digital solutions including:\n\n💻 Web Development - Custom websites & web apps\n📱 Mobile Development - iOS & Android apps\n☁️ Cloud Solutions - AWS, Azure, GCP\n⚙️ DevOps & CI/CD - Automation & deployment\n\nWhich service interests you most?",
      "I need a website": "Great choice! We build modern, responsive websites tailored to your needs.\n\n✨ Features:\n- Custom design\n- Mobile responsive\n- SEO optimized\n- Fast loading\n- Secure & scalable\n\nTo provide an accurate quote, I'll need some information. What's your name?",
      "Mobile app development": "Excellent! We create stunning mobile apps for iOS and Android.\n\n✨ We offer:\n- Native development\n- Cross-platform (React Native)\n- UI/UX design\n- App Store deployment\n\nLet's get started! What's your name?",
      "Get pricing estimate": "I'd be happy to provide a pricing estimate! Our projects typically range from:\n\n💰 Starter: $999/month\n💎 Professional: $2,499/month\n🚀 Enterprise: $4,999/month\n\nTo give you an accurate quote, I need to know more about your project. What's your name?"
    };

    const response = responses[service] || "That sounds interesting! Let me help you with that. What's your name?";
    
    if (service.includes("services")) {
      setConversationState('service');
      addBotMessage(response);
    } else {
      setConversationState('info');
      addBotMessage(response);
    }
  };

  const handleInput = async (value: string) => {
    if (!value.trim()) return;

    addUserMessage(value);
    setInputValue('');

    if (conversationState === 'info') {
      if (!leadData.name) {
        setLeadData(prev => ({ ...prev, name: value }));
        addBotMessage(`Nice to meet you, ${value}! 👋 What's the best email to reach you?`);
      } else if (!leadData.email) {
        if (!isValidEmail(value)) {
          addBotMessage("Hmm, that doesn't look like a valid email. Could you please provide a valid email address?");
          return;
        }
        setLeadData(prev => ({ ...prev, email: value }));
        addBotMessage("Perfect! And your phone number? (Optional - you can skip by typing 'skip')");
      } else if (!leadData.phone) {
        const phone = value.toLowerCase() === 'skip' ? '' : value;
        setLeadData(prev => ({ ...prev, phone }));
        addBotMessage("Great! Tell me a bit about your project. What are you looking to build?");
      } else if (!leadData.message) {
        setLeadData(prev => ({ ...prev, message: value }));
        setConversationState('pricing');
        addBotMessage(
          "Awesome! Based on your needs, here's what I recommend:\n\n" +
          getPricingRecommendation(value) +
          "\n\nWould you like to book a free consultation with our team?",
          ["Yes, book consultation", "Tell me more", "I'll think about it"]
        );
      }
    } else if (conversationState === 'pricing') {
      if (value.includes("book") || value.includes("Yes")) {
        await submitLead();
        addBotMessage(
          "🎉 Excellent! I've sent your information to our team. Someone will reach out within 24 hours to schedule your consultation.\n\n" +
          "In the meantime, feel free to explore our portfolio or check out our blog for insights!\n\n" +
          "Is there anything else I can help you with?",
          ["View portfolio", "Read blog", "Contact page", "Start over"]
        );
        setConversationState('complete');
      } else if (value.includes("more")) {
        addBotMessage(
          "Our consultation includes:\n\n" +
          "✅ 30-minute video call\n" +
          "✅ Project scope discussion\n" +
          "✅ Technical recommendations\n" +
          "✅ Accurate pricing quote\n" +
          "✅ Timeline estimation\n\n" +
          "Ready to book?",
          ["Yes, book consultation", "I'll think about it"]
        );
      } else {
        addBotMessage(
          "No problem! Take your time. When you're ready, just come back and chat with me. 😊\n\n" +
          "Would you like me to send you some resources?",
          ["View portfolio", "Read blog", "Pricing page"]
        );
      }
    } else if (conversationState === 'complete') {
      handleNavigationRequest(value);
    }
  };

  const handleNavigationRequest = (request: string) => {
    if (request.includes("portfolio")) {
      addBotMessage("Great! I'll take you to our portfolio page where you can see our amazing work! 🎨");
      setTimeout(() => window.location.href = '/portfolio', 1500);
    } else if (request.includes("blog")) {
      addBotMessage("Heading to our blog! Check out our latest insights and tutorials. 📝");
      setTimeout(() => window.location.href = '/blog', 1500);
    } else if (request.includes("contact")) {
      addBotMessage("Taking you to our contact page! 📧");
      setTimeout(() => window.location.href = '/contact', 1500);
    } else if (request.includes("Start over")) {
      resetChat();
    } else {
      addBotMessage("Is there anything else I can help you with?", [
        "View portfolio",
        "Read blog",
        "Get pricing",
        "Start over"
      ]);
    }
  };

  const getPricingRecommendation = (projectDescription: string): string => {
    const desc = projectDescription.toLowerCase();
    
    if (desc.includes('simple') || desc.includes('basic') || desc.includes('landing')) {
      return "💰 **Starter Plan** ($999/month)\nPerfect for your needs! Includes basic features and 1 month support.";
    } else if (desc.includes('complex') || desc.includes('advanced') || desc.includes('enterprise')) {
      return "🚀 **Enterprise Plan** ($4,999/month)\nBest fit for your requirements! Includes unlimited features and dedicated support.";
    } else {
      return "💎 **Professional Plan** ($2,499/month)\nIdeal for your project! Includes advanced features and 3 months support.";
    }
  };

  const isValidEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const submitLead = async () => {
    try {
      await chatLeadService.submit({
        name: leadData.name,
        email: leadData.email,
        phone: leadData.phone,
        message: `Service: ${leadData.service}\nProject: ${leadData.message}\nBudget: ${leadData.budget}`
      });
    } catch (error) {
      console.error('Error submitting lead:', error);
    }
  };

  const resetChat = () => {
    setMessages([]);
    setConversationState('greeting');
    setLeadData({
      name: '',
      email: '',
      phone: '',
      service: '',
      budget: '',
      message: ''
    });
    addBotMessage(
      "Hi! I'm Devvy, your digital assistant! 🤖 I'm here to help you find the perfect solution for your project. What brings you here today?",
      [
        "Tell me about your services",
        "I need a website",
        "Mobile app development",
        "Get pricing estimate"
      ]
    );
  };

  return (
    <div className="chat-assistant">
      {!isOpen && (
        <button className="chat-button" onClick={() => setIsOpen(true)}>
          <span className="chat-button-icon">🤖</span>
          <span className="chat-notification">1</span>
        </button>
      )}

      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar">🤖</div>
              <div className="chat-header-text">
                <h3>Devvy</h3>
                <p>AI Assistant • Online</p>
              </div>
            </div>
            <button className="chat-close" onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((message) => (
              <div key={message.id} className={`chat-message ${message.sender}`}>
                <div className={`message-avatar ${message.sender}`}>
                  {message.sender === 'bot' ? '🤖' : '👤'}
                </div>
                <div>
                  <div className="message-content">
                    <p style={{ whiteSpace: 'pre-line' }}>{message.text}</p>
                  </div>
                  {message.options && (
                    <div className="chat-options">
                      {message.options.map((option, index) => (
                        <button
                          key={index}
                          className="chat-option-btn"
                          onClick={() => handleServiceInquiry(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chat-message bot">
                <div className="message-avatar bot">🤖</div>
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-area">
            <form className="chat-form" onSubmit={(e) => { e.preventDefault(); handleInput(inputValue); }}>
              <div className="chat-input-wrapper">
                <input
                  type="text"
                  className="chat-input"
                  placeholder="Type your message..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  className="chat-send-btn"
                  disabled={!inputValue.trim() || isTyping}
                >
                  📤
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatAssistant;
