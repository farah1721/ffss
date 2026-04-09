# DIAGNOSTIC GUIDE: "Only developers can submit applications"

## 🔍 PROBLEM

Backend is rejecting the application with: "Only developers can submit applications"

This means the JWT token does NOT contain `ROLE_DEVELOPER` authority.

## 🎯 ROOT CAUSE

The user's role in the database is NOT set to `DEVELOPER`, OR the user is using an old JWT token from before the role was updated.

## ✅ STEP-BY-STEP FIX

### Step 1: Check Backend Logs

When you try to apply, look for these logs:

```
=== APPLICATION CONTROLLER DEBUG ===
Authenticated user: john_doe
Authorities from token: [ROLE_USER]  <-- THIS IS THE PROBLEM!
User role from DB: USER              <-- THIS IS THE PROBLEM!
Has ROLE_DEVELOPER authority? false  <-- THIS IS THE PROBLEM!
```

**If you see `ROLE_USER` or `ROLE_CLIENT` instead of `ROLE_DEVELOPER`, continue to Step 2.**

### Step 2: Check Database Role

Run this SQL query:

```sql
SELECT id, username, email, role FROM users WHERE username = 'your_username';
```

**Expected Result:**
```
id | username  | email              | role
---+-----------+--------------------+-----------
5  | john_doe  | john@example.com   | DEVELOPER
```

**If role is NOT `DEVELOPER`, continue to Step 3.**

### Step 3: Update Database Role

Run this SQL command (replace with your actual username or email):

```sql
-- Option 1: Update by username
UPDATE users SET role = 'DEVELOPER' WHERE username = 'john_doe';

-- Option 2: Update by email
UPDATE users SET role = 'DEVELOPER' WHERE email = 'john@example.com';

-- Option 3: Update by ID
UPDATE users SET role = 'DEVELOPER' WHERE id = 5;
```

**Verify the update:**
```sql
SELECT id, username, email, role FROM users WHERE username = 'john_doe';
```

Should now show:
```
id | username  | email              | role
---+-----------+--------------------+-----------
5  | john_doe  | john@example.com   | DEVELOPER
```

### Step 4: CRITICAL - Logout and Login Again

**This is the most important step!**

1. Go to frontend
2. Click Logout
3. Login again with same credentials
4. New JWT token will be generated with `ROLE_DEVELOPER`

**Why?** Old JWT tokens contain the old role. You need a fresh token.

### Step 5: Verify New Token

After logging in again, check browser console:

```javascript
// In browser console, run:
localStorage.getItem('token')
```

You can decode the JWT token at https://jwt.io to verify it contains:
```json
{
  "role": "DEVELOPER"
}
```

### Step 6: Try Applying Again

1. Browse projects
2. Click "Apply" on a project
3. Fill in the form
4. Submit

**Expected Backend Logs:**
```
=== APPLICATION CONTROLLER DEBUG ===
Authenticated user: john_doe
Authorities from token: [ROLE_DEVELOPER]  ✓ CORRECT!
User role from DB: DEVELOPER              ✓ CORRECT!
Has ROLE_DEVELOPER authority? true        ✓ CORRECT!
Application created successfully: 1       ✓ SUCCESS!
```

## 🚨 COMMON MISTAKES

### Mistake 1: Not Logging Out After Database Update
**Problem:** User updates database but doesn't logout/login
**Result:** Still using old token with old role
**Fix:** MUST logout and login again

### Mistake 2: Wrong Role Value in Database
**Problem:** Database has `ROLE_DEVELOPER` instead of `DEVELOPER`
**Result:** JWT will have `ROLE_ROLE_DEVELOPER` (double prefix)
**Fix:** Database should have `DEVELOPER` (no ROLE_ prefix)

### Mistake 3: Updating Wrong User
**Problem:** Updated a different user's role
**Result:** Logged-in user still has wrong role
**Fix:** Make sure you're updating the correct user (check username/email)

## 📊 ROLE FLOW DIAGRAM

```
Database          JWT Token         Spring Security
--------          ---------         ---------------
DEVELOPER    →    "DEVELOPER"   →   ROLE_DEVELOPER
   ↑                  ↑                    ↑
   |                  |                    |
Stored in DB    In JWT claim      Authority granted
(no prefix)     (no prefix)       (with ROLE_ prefix)
```

## 🧪 QUICK TEST

Run these SQL commands to diagnose:

```sql
-- 1. Check all users
SELECT username, email, role FROM users;

-- 2. Check specific user (replace with your username)
SELECT username, email, role FROM users WHERE username = 'your_username';

-- 3. Count developers
SELECT COUNT(*) as developer_count FROM users WHERE role = 'DEVELOPER';

-- 4. If count is 0, no developers exist - create one:
UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username';
```

## ✅ SUCCESS CHECKLIST

- [ ] Database role is `DEVELOPER` (not `USER`, not `CLIENT`)
- [ ] User logged out after database update
- [ ] User logged in again (fresh token)
- [ ] Backend logs show `[ROLE_DEVELOPER]` in authorities
- [ ] Backend logs show `Has ROLE_DEVELOPER authority? true`
- [ ] Application submitted successfully
- [ ] No "Only developers" error

## 🎯 EXPECTED RESULT

✅ Developer can apply to projects
✅ No "Only developers can submit applications" error
✅ Application saved in database
✅ Client can see the application

---

**If still not working after following all steps, check:**
1. Backend is running (http://localhost:8080)
2. Database connection is working
3. User exists in database
4. Token is being sent from frontend (check Network tab)
