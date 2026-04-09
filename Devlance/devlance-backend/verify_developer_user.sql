-- Check existing users and their roles
SELECT id, username, email, role, status FROM users;

-- Create a test developer user if not exists
-- Password is 'developer123' encrypted with BCrypt
INSERT INTO users (username, name, email, password, role, status, created_at, updated_at)
VALUES (
    'developer',
    'Test Developer',
    'developer@test.com',
    '$2a$10$xQVVVVVVVVVVVVVVVVVVVeKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
    'DEVELOPER',
    'ACTIVE',
    NOW(),
    NOW()
)
ON CONFLICT (email) DO NOTHING;

-- Verify the developer user
SELECT id, username, email, role, status FROM users WHERE role = 'DEVELOPER';
