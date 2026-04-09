-- ========================================
-- CORRECT FIX: Update User Role to DEVELOPER
-- ========================================
-- IMPORTANT: Roles in database are stored WITHOUT "ROLE_" prefix
-- Database: DEVELOPER (not ROLE_DEVELOPER)
-- JWT adds "ROLE_" prefix automatically
-- ========================================

-- Step 1: Check all users and their current roles
SELECT id, username, email, role, status FROM users ORDER BY created_at DESC;

-- Step 2: Find the user you want to update
-- Look for the email or username you use to login

-- Step 3: Update user role to DEVELOPER
-- REPLACE 'your_email@example.com' with YOUR actual email address

UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';

-- Alternative options:
-- UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username';
-- UPDATE users SET role = 'DEVELOPER' WHERE id = 1;

-- Step 4: Verify the update worked
SELECT id, username, email, role FROM users WHERE email = 'your_email@example.com';

-- Expected result:
-- id | username  | email                | role
-- ---+-----------+----------------------+-----------
-- 5  | john_doe  | john@example.com     | DEVELOPER

-- Step 5: Check all developers
SELECT id, username, email, role FROM users WHERE role = 'DEVELOPER';

-- ========================================
-- QUICK FIXES FOR COMMON SCENARIOS
-- ========================================

-- Update ALL non-admin users to DEVELOPER (for testing)
-- UPDATE users SET role = 'DEVELOPER' WHERE role = 'USER';

-- Update specific user by username
-- UPDATE users SET role = 'DEVELOPER' WHERE username = 'testuser';

-- Update specific user by ID
-- UPDATE users SET role = 'DEVELOPER' WHERE id = 5;

-- ========================================
-- VERIFICATION QUERY
-- ========================================

SELECT 
    id,
    username, 
    email, 
    role,
    status,
    CASE 
        WHEN role = 'DEVELOPER' THEN '✓ Can apply to projects'
        WHEN role = 'CLIENT' THEN '✓ Can post projects'
        WHEN role = 'ADMIN' THEN '✓ Full admin access'
        WHEN role = 'USER' THEN '✗ Cannot apply (need DEVELOPER role)'
        ELSE '? Unknown role'
    END as permissions
FROM users
ORDER BY role, username;

-- ========================================
-- CRITICAL NOTES
-- ========================================
-- 1. Database roles: USER, CLIENT, DEVELOPER, ADMIN (NO "ROLE_" prefix)
-- 2. JWT token will contain: "role": "DEVELOPER"
-- 3. Spring Security will create authority: "ROLE_DEVELOPER"
-- 4. After updating database, user MUST logout and login again
-- 5. New JWT token will have the updated role
-- 6. Old tokens still have the old role
-- ========================================

-- After running this script:
-- 1. User MUST logout from frontend
-- 2. User MUST login again
-- 3. New JWT token will have "ROLE_DEVELOPER" authority
-- 4. Developer can now apply to projects
