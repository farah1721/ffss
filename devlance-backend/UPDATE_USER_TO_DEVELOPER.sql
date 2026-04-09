-- ========================================
-- IMMEDIATE FIX: Update User Role to DEVELOPER
-- ========================================

-- Step 1: Find your user (check which one you're logged in as)
SELECT id, username, email, role, status FROM users ORDER BY created_at DESC;

-- Step 2: Update the user role to DEVELOPER
-- IMPORTANT: Replace 'your_email@example.com' with YOUR actual email

-- Option A: Update by email (RECOMMENDED)
UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';

-- Option B: Update by username
-- UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username';

-- Option C: Update by ID
-- UPDATE users SET role = 'DEVELOPER' WHERE id = 1;

-- Step 3: Verify the update
SELECT id, username, email, role FROM users WHERE role = 'DEVELOPER';

-- Step 4: If you want to update ALL non-admin users to DEVELOPER (for testing)
-- UPDATE users SET role = 'DEVELOPER' WHERE role = 'USER' AND email != 'admin@example.com';

-- ========================================
-- IMPORTANT NOTES:
-- ========================================
-- 1. Roles in database are: USER, CLIENT, DEVELOPER, ADMIN (NO "ROLE_" prefix)
-- 2. JWT filter adds "ROLE_" prefix automatically
-- 3. After updating, user MUST logout and login again
-- 4. New JWT token will have "ROLE_DEVELOPER" authority
-- ========================================

-- Quick verification query
SELECT 
    username, 
    email, 
    role,
    CASE 
        WHEN role = 'DEVELOPER' THEN '✓ Can apply to projects'
        WHEN role = 'CLIENT' THEN '✓ Can post projects'
        WHEN role = 'ADMIN' THEN '✓ Full access'
        ELSE '✗ Cannot apply (USER role)'
    END as permissions
FROM users
ORDER BY role, username;
