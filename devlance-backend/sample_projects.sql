-- Sample Projects for Testing Admin Projects Page
-- Run this in PostgreSQL to add test data

INSERT INTO projects (title, description, image_url, project_url, technologies, status, created_at, updated_at)
VALUES 
('E-Commerce Platform', 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard', 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500', 'https://example.com/ecommerce', 'React, Node.js, MongoDB, Stripe', 'ACTIVE', NOW(), NOW()),

('Mobile Banking App', 'Secure mobile banking application with biometric authentication and real-time transactions', 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500', 'https://example.com/banking', 'React Native, Firebase, Node.js', 'ACTIVE', NOW(), NOW()),

('AI Chatbot System', 'Intelligent chatbot powered by machine learning for customer support automation', 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=500', 'https://example.com/chatbot', 'Python, TensorFlow, FastAPI, React', 'INACTIVE', NOW(), NOW()),

('Social Media Dashboard', 'Analytics dashboard for managing multiple social media accounts with scheduling features', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500', 'https://example.com/social', 'Vue.js, Express, PostgreSQL', 'ACTIVE', NOW(), NOW()),

('Healthcare Portal', 'Patient management system with appointment scheduling and telemedicine capabilities', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500', 'https://example.com/healthcare', 'Angular, Spring Boot, MySQL', 'ACTIVE', NOW(), NOW());
