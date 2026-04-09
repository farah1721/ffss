-- Delete existing admin user if exists
DELETE FROM users WHERE email = 'admin@devlance.com';

-- Create admin user with BCrypt hash for "Admin@123"
-- This hash is generated using BCrypt with strength 10
INSERT INTO users (username, email, password, role, created_at, updated_at)
VALUES (
    'admin',
    'admin@devlance.com',
    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    'ADMIN',
    NOW(),
    NOW()
);

-- Verify the user was created
SELECT id, username, email, role, created_at FROM users WHERE email = 'admin@devlance.com';
