# 🎯 SIMPLE 3-STEP FIX: "Your role: USER" Error

## ⚡ THE PROBLEM

Backend says: **"Only developers can submit applications. Your role: USER"**

This means your user account has role `USER` instead of `DEVELOPER` in the database.

---

## ✅ THE FIX (3 STEPS - 2 MINUTES)

### STEP 1: Open Database

```bash
psql -U postgres -d devlance
```

### STEP 2: Run This Command

**Replace `your_email@example.com` with YOUR actual email:**

```sql
UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';
```

**Verify it worked:**

```sql
SELECT username, email, role FROM users WHERE email = 'your_email@example.com';
```

**You should see:**
```
username  | email                | role
----------+----------------------+-----------
john_doe  | john@example.com     | DEVELOPER
```

### STEP 3: Logout and Login Again

1. Go to http://localhost:3000
2. Click **Logout**
3. **Login again** with same credentials

**That's it! Try applying to a project now.**

---

## 🔍 WHY THIS WORKS

### Before Fix:
- Database role: `USER`
- JWT token: `"role": "USER"`
- Spring Security: `ROLE_USER`
- Result: ❌ Cannot apply

### After Fix:
- Database role: `DEVELOPER`
- JWT token: `"role": "DEVELOPER"`
- Spring Security: `ROLE_DEVELOPER`
- Result: ✅ Can apply

---

## 🚨 IMPORTANT

**You MUST logout and login again!**

Why? The old JWT token still contains `"role": "USER"`. When you login again, a new token is generated with `"role": "DEVELOPER"`.

---

## 📋 QUICK REFERENCE

### If you don't know your email:

```sql
-- See all users
SELECT id, username, email, role FROM users;
```

### Update by username instead:

```sql
UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username';
```

### Update by ID:

```sql
UPDATE users SET role = 'DEVELOPER' WHERE id = 5;
```

---

## ✅ VERIFY IT WORKED

### Check Backend Logs

After applying, you should see:

```
Authorities from token: [ROLE_DEVELOPER]  ✓
User role from DB: DEVELOPER              ✓
Has ROLE_DEVELOPER authority? true        ✓
Application created successfully: 1       ✓
```

### Check Frontend

- No error message
- "Application submitted successfully!" alert
- Application appears in "My Applications"

---

## 🎯 TROUBLESHOOTING

### Still getting "Your role: USER"?

**Did you logout and login again?** This is the most common mistake!

1. Clear browser cache (Ctrl+Shift+Delete)
2. Logout
3. Login again
4. Try applying again

### Database update didn't work?

**Check you're updating the correct user:**

```sql
-- Find your user first
SELECT id, username, email, role FROM users WHERE email = 'your_email@example.com';

-- If it shows USER, update it
UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';

-- Verify again
SELECT id, username, email, role FROM users WHERE email = 'your_email@example.com';
```

---

## 🎉 SUCCESS!

When it works, you'll see:

✅ No "Your role: USER" error
✅ "Application submitted successfully!" message
✅ Application saved in database
✅ Application appears in your list
✅ Client can see your application

---

## 📞 NEED HELP?

**Can't connect to database?**
```bash
# Make sure PostgreSQL is running
# Then try:
psql -U postgres -d devlance
```

**Forgot your email?**
```sql
SELECT username, email FROM users ORDER BY created_at DESC LIMIT 5;
```

**Want to update multiple users?**
```sql
-- Update all USER roles to DEVELOPER
UPDATE users SET role = 'DEVELOPER' WHERE role = 'USER';
```

---

**Status: ✅ SOLUTION PROVIDED**

Just run the SQL command and login again. It will work!
