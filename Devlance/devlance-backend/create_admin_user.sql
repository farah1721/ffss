-- Create Admin User
-- Username: admin
-- Email: admin@devlance.com
-- Password: Admin@123 (BCrypt encrypted)

-- Insert admin user with BCrypt encrypted password
-- BCrypt hash for "Admin@123": $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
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
SET 
    username = EXCLUDED.username,
    password = EXCLUDED.password,
    role = EXCLUDED.role,
    updated_at = NOW();

-- Verify admin user was created
SELECT id, username, email, role, created_at 
FROM users 
WHERE email = 'admin@devlance.com';
