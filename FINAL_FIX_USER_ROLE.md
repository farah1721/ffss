# FINAL FIX: "Your role: USER" Error

## 🎯 PROBLEM IDENTIFIED

Backend logs show: **"Only developers can submit applications. Your role: USER"**

This means the user's role in the database is `USER` instead of `DEVELOPER`.

## ✅ COMPLETE SOLUTION (3 STEPS)

### STEP 1: Update Database Role

**Open PostgreSQL and run:**

```bash
# Connect to database
psql -U postgres -d devlance
```

**Find your user:**
```sql
SELECT id, username, email, role FROM users ORDER BY created_at DESC;
```

**Update to DEVELOPER role (choose one):**

```sql
-- Option A: Update by email (RECOMMENDED)
UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';

-- Option B: Update by username
UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username';

-- Option C: Update by ID
UPDATE users SET role = 'DEVELOPER' WHERE id = 5;
```

**Verify the update:**
```sql
SELECT id, username, email, role FROM users WHERE email = 'your_email@example.com';
```

**Expected result:**
```
id | username  | email                | role
---+-----------+----------------------+-----------
5  | john_doe  | john@example.com     | DEVELOPER
```

### STEP 2: Logout and Login Again (CRITICAL!)

**This is the most important step!**

1. Go to frontend (http://localhost:3000)
2. Click **Logout**
3. **Login again** with same credentials
4. New JWT token will be generated with `ROLE_DEVELOPER`

**Why?** The old JWT token still contains `role: "USER"`. You need a fresh token with `role: "DEVELOPER"`.

### STEP 3: Try Applying to Project

1. Go to Developer Dashboard
2. Browse Projects
3. Click "Apply" on any project
4. Fill in the form (cover letter, bid, delivery time)
5. Click "Submit Proposal"

**Expected result:** ✅ "Application submitted successfully!"

## 🔍 VERIFY IT WORKED

### Check Backend Logs

After applying, you should see:

```
=== APPLICATION CONTROLLER DEBUG ===
Authenticated user: john_doe
Authorities from token: [ROLE_DEVELOPER]  ✓ CORRECT!
User role from DB: DEVELOPER              ✓ CORRECT!
Has ROLE_DEVELOPER authority? true        ✓ CORRECT!
Application created successfully: 1       ✓ SUCCESS!
```

### Check Frontend

- No error message
- Success alert appears
- Application appears in "My Applications"

## 🚨 TROUBLESHOOTING

### Issue 1: Still Getting "Your role: USER"

**Cause:** You didn't logout and login again

**Fix:**
1. Clear browser cache
2. Logout
3. Login again
4. Try applying again

### Issue 2: Database Update Didn't Work

**Verify:**
```sql
SELECT username, email, role FROM users WHERE email = 'your_email@example.com';
```

**If still shows USER:**
- Check you're updating the correct user
- Check spelling of email/username
- Try updating by ID instead

### Issue 3: Can't Connect to Database

**Fix:**
```bash
# Make sure PostgreSQL is running
# Windows:
net start postgresql-x64-18

# Then connect:
psql -U postgres -d devlance
```

## 📋 QUICK REFERENCE

### Database Roles (NO "ROLE_" prefix)
- `USER` - Default role (cannot apply to projects)
- `CLIENT` - Can post projects
- `DEVELOPER` - Can apply to projects ✓
- `ADMIN` - Full access

### JWT Token Roles (WITH "ROLE_" prefix)
- `ROLE_USER`
- `ROLE_CLIENT`
- `ROLE_DEVELOPER` ✓
- `ROLE_ADMIN`

### How It Works
```
Database: DEVELOPER → JWT: "DEVELOPER" → Filter: ROLE_DEVELOPER
```

## 🎯 ONE-COMMAND FIX

If you know your email, run this single command:

```sql
-- Replace with your actual email
UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';
```

Then **logout and login again**.

## ✅ SUCCESS CHECKLIST

- [ ] Ran SQL UPDATE command
- [ ] Verified role is DEVELOPER in database
- [ ] Logged out from frontend
- [ ] Logged in again (fresh token)
- [ ] Backend logs show `[ROLE_DEVELOPER]`
- [ ] Backend logs show `Has ROLE_DEVELOPER authority? true`
- [ ] Application submitted successfully
- [ ] No "Your role: USER" error

## 🎉 EXPECTED FINAL RESULT

✅ User role in database: `DEVELOPER`
✅ JWT token contains: `"role": "DEVELOPER"`
✅ Spring Security authority: `ROLE_DEVELOPER`
✅ Developer can apply to projects
✅ Application saved successfully
✅ Client receives application

---

## 📞 STILL NOT WORKING?

**Run this diagnostic:**

```sql
-- 1. Check user exists
SELECT * FROM users WHERE email = 'your_email@example.com';

-- 2. Check role value
SELECT role FROM users WHERE email = 'your_email@example.com';

-- 3. Update role
UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';

-- 4. Verify update
SELECT role FROM users WHERE email = 'your_email@example.com';
```

**Expected output after step 4:**
```
   role
-----------
 DEVELOPER
```

If you see `DEVELOPER`, then **logout and login again** - it will work!

---

**Status: ✅ SOLUTION PROVIDED**

The fix is simple: Update database role to `DEVELOPER` and login again. That's it!
