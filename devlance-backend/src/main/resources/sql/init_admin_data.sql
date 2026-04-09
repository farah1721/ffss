-- Admin User Setup
-- Username: admin
-- Email: admin@devlance.com
-- Password: Admin@123 (BCrypt encrypted)
INSERT INTO users (username, email, password, role, created_at, updated_at)
VALUES ('admin', 'admin@devlance.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN', NOW(), NOW())
ON CONFLICT (email) DO UPDATE 
SET 
    username = EXCLUDED.username,
    password = EXCLUDED.password,
    role = EXCLUDED.role,
    updated_at = NOW();

-- Sample Platform Settings
INSERT INTO platform_settings (commission_rate, registration_enabled, maintenance_mode, ai_system_enabled, updated_at)
VALUES (10.0, true, false, true, NOW())
ON CONFLICT DO NOTHING;

-- Sample Projects
INSERT INTO projects (title, description, image_url, project_url, technologies, client_id, developer_id, budget, status, created_at, updated_at)
VALUES 
('E-commerce Platform', 'Full-stack e-commerce solution', 'https://example.com/img1.jpg', 'https://example.com', 'React, Node.js, PostgreSQL', 1, 2, 15000.00, 'ONGOING', NOW(), NOW()),
('Mobile App Development', 'iOS and Android app', 'https://example.com/img2.jpg', 'https://example.com', 'React Native, Firebase', 3, 4, 20000.00, 'COMPLETED', NOW(), NOW()),
('Corporate Website', 'Business website redesign', 'https://example.com/img3.jpg', 'https://example.com', 'Next.js, TailwindCSS', 5, 6, 8000.00, 'PENDING', NOW(), NOW());

-- Sample Transactions
INSERT INTO transactions (payment_id, project_id, amount, commission, status, created_at)
VALUES 
('PAY-001', 1, 15000.00, 1500.00, 'COMPLETED', NOW()),
('PAY-002', 2, 20000.00, 2000.00, 'COMPLETED', NOW()),
('PAY-003', 3, 8000.00, 800.00, 'PENDING', NOW());

-- Sample Support Tickets
INSERT INTO support_tickets (subject, message, user_id, user_email, status, priority, created_at, updated_at)
VALUES 
('Payment Issue', 'Unable to process payment for project #123', 1, 'user1@example.com', 'OPEN', 'HIGH', NOW(), NOW()),
('Account Access', 'Cannot login to my account', 2, 'user2@example.com', 'IN_PROGRESS', 'MEDIUM', NOW(), NOW()),
('Feature Request', 'Add dark mode to dashboard', 3, 'user3@example.com', 'OPEN', 'LOW', NOW(), NOW());

-- Sample Activity Logs
INSERT INTO activity_logs (action, details, user_id, ip_address, created_at)
VALUES 
('USER_LOGIN', 'Admin user logged in', 1, '192.168.1.1', NOW()),
('PROJECT_CREATED', 'New project created: E-commerce Platform', 1, '192.168.1.1', NOW()),
('USER_REGISTERED', 'New user registered', 2, '192.168.1.2', NOW()),
('PAYMENT_COMPLETED', 'Payment completed for project #1', 1, '192.168.1.1', NOW());
