-- ========================================
-- DEFINITIVE FIX: Update User to Developer
-- ========================================
-- 
-- CRITICAL: Database stores enum values WITHOUT "ROLE_" prefix
-- Correct values: USER, CLIENT, DEVELOPER, ADMIN
-- WRONG values: ROLE_USER, ROLE_CLIENT, ROLE_DEVELOPER, ROLE_ADMIN
--
-- ========================================

-- STEP 1: Find all users
SELECT id, username, email, role, status FROM users ORDER BY created_at DESC;

-- STEP 2: Identify YOUR user (the one you login with)
-- Look for your email or username in the results above

-- STEP 3: Update YOUR user to DEVELOPER role
-- ⚠️ REPLACE 'your_email@example.com' WITH YOUR ACTUAL EMAIL ⚠️

UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';

-- Alternative: Update by username
-- UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username';

-- Alternative: Update by ID
-- UPDATE users SET role = 'DEVELOPER' WHERE id = 5;

-- STEP 4: Verify the update
SELECT id, username, email, role FROM users WHERE email = 'your_email@example.com';

-- ✅ Expected result:
-- id | username  | email                | role
-- ---+-----------+----------------------+-----------
-- 5  | john_doe  | john@example.com     | DEVELOPER

-- ❌ If you see "USER", the update didn't work - check your email/username

-- STEP 5: Verify all developers
SELECT id, username, email, role FROM users WHERE role = 'DEVELOPER';

-- ========================================
-- AFTER RUNNING THIS SCRIPT:
-- ========================================
-- 1. Go to http://localhost:3000
-- 2. Click LOGOUT
-- 3. LOGIN AGAIN with same credentials
-- 4. Try applying to a project
-- 5. Should work! ✅
-- ========================================

-- ========================================
-- TROUBLESHOOTING
-- ========================================

-- If you don't know your email:
SELECT username, email FROM users WHERE username = 'your_username';

-- Update all non-admin users to DEVELOPER (for testing):
-- UPDATE users SET role = 'DEVELOPER' WHERE role = 'USER' AND id != 1;

-- Check if any user has wrong role format:
SELECT id, username, email, role FROM users WHERE role LIKE 'ROLE_%';
-- ⚠️ If this returns any rows, those are WRONG! Should be empty.

-- Fix wrong role format (if needed):
-- UPDATE users SET role = 'DEVELOPER' WHERE role = 'ROLE_DEVELOPER';
-- UPDATE users SET role = 'CLIENT' WHERE role = 'ROLE_CLIENT';
-- UPDATE users SET role = 'USER' WHERE role = 'ROLE_USER';
-- UPDATE users SET role = 'ADMIN' WHERE role = 'ROLE_ADMIN';

-- ========================================
-- VERIFICATION
-- ========================================

SELECT 
    id,
    username,
    email,
    role,
    CASE 
        WHEN role = 'DEVELOPER' THEN '✅ Can apply to projects'
        WHEN role = 'CLIENT' THEN '✅ Can post projects'
        WHEN role = 'ADMIN' THEN '✅ Full admin access'
        WHEN role = 'USER' THEN '❌ Cannot apply (basic user)'
        ELSE '⚠️ Invalid role: ' || role
    END as status
FROM users
ORDER BY 
    CASE role
        WHEN 'ADMIN' THEN 1
        WHEN 'DEVELOPER' THEN 2
        WHEN 'CLIENT' THEN 3
        WHEN 'USER' THEN 4
        ELSE 5
    END,
    username;

-- ========================================
-- IMPORTANT NOTES
-- ========================================
-- 
-- ✅ CORRECT database values:
--    USER, CLIENT, DEVELOPER, ADMIN
--
-- ❌ WRONG database values:
--    ROLE_USER, ROLE_CLIENT, ROLE_DEVELOPER, ROLE_ADMIN
--
-- How it works:
--    Database: DEVELOPER
--         ↓
--    JWT Token: "role": "DEVELOPER"
--         ↓
--    JWT Filter: Creates authority "ROLE_DEVELOPER"
--         ↓
--    Controller: Checks for "ROLE_DEVELOPER"
--
-- The "ROLE_" prefix is added by JwtAuthenticationFilter,
-- NOT stored in the database!
--
-- ========================================
