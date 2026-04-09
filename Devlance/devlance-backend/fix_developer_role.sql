-- ========================================
-- FIX DEVELOPER ACCESS DENIED ISSUE
-- ========================================

-- Step 1: Check all users and their roles
SELECT id, username, email, role, status, created_at 
FROM users 
ORDER BY created_at DESC;

-- Step 2: Find users who should be developers
SELECT id, username, email, role 
FROM users 
WHERE role != 'ADMIN';

-- Step 3: Update a specific user to DEVELOPER role
-- REPLACE 'your_username' with actual username or email
-- Example: UPDATE users SET role = 'DEVELOPER' WHERE username = 'john_doe';
-- Example: UPDATE users SET role = 'DEVELOPER' WHERE email = 'john@example.com';

-- UNCOMMENT AND MODIFY THIS LINE:
-- UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username_here';

-- Step 4: Verify the update
SELECT id, username, email, role 
FROM users 
WHERE role = 'DEVELOPER';

-- Step 5: Create a test developer user (if needed)
-- Password is 'developer123' (BCrypt encrypted)
INSERT INTO users (username, name, email, password, role, status, created_at, updated_at)
VALUES (
    'testdev',
    'Test Developer',
    'testdev@devlance.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'DEVELOPER',
    'ACTIVE',
    NOW(),
    NOW()
)
ON CONFLICT (email) DO NOTHING;

-- Step 6: Final verification
SELECT 
    id, 
    username, 
    email, 
    role, 
    status,
    CASE 
        WHEN role = 'DEVELOPER' THEN '✓ CORRECT'
        ELSE '✗ NEEDS UPDATE'
    END as role_status
FROM users
ORDER BY role, username;

-- ========================================
-- IMPORTANT NOTES:
-- ========================================
-- 1. Roles in database must be: USER, CLIENT, DEVELOPER, ADMIN
-- 2. NOT: ROLE_USER, ROLE_CLIENT, etc. (no ROLE_ prefix in DB)
-- 3. JWT adds "ROLE_" prefix automatically when creating authorities
-- 4. After updating role, user MUST logout and login again
-- 5. New JWT token will contain updated role
-- 6. Old tokens will still have old role
-- ========================================

-- Quick fix for most common case:
-- If you know the username or email, uncomment and run:
-- UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';
-- UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username';
