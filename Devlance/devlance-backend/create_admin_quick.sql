-- Create Admin User for DevLance Platform
-- Password: admin123 (BCrypt encrypted)

INSERT INTO users (username, email, password, role, created_at, updated_at)
VALUES (
    'admin',
    'admin@devlance.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'ADMIN',
    NOW(),
    NOW()
)
ON CONFLICT (email) DO UPDATE 
SET role = 'ADMIN',
    updated_at = NOW();

-- Verify admin user created
SELECT id, username, email, role, created_at 
FROM users 
WHERE role = 'ADMIN';
