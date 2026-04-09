# ⚡ QUICK COMMAND REFERENCE

## 🎯 THE FIX (Copy & Paste)

### Step 1: Connect to Database
```bash
psql -U postgres -d devlance
```

### Step 2: Run This Command
**⚠️ Replace `your_email@example.com` with YOUR actual email!**

```sql
UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';
```

### Step 3: Verify
```sql
SELECT username, email, role FROM users WHERE email = 'your_email@example.com';
```

**Expected output:**
```
username  | email                | role
----------+----------------------+-----------
john_doe  | john@example.com     | DEVELOPER
```

### Step 4: Logout & Login
1. Go to http://localhost:3000
2. Click Logout
3. Login again

### Step 5: Test
Try applying to a project - should work! ✅

---

## 📋 ALTERNATIVE COMMANDS

### Update by Username
```sql
UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username';
```

### Update by ID
```sql
UPDATE users SET role = 'DEVELOPER' WHERE id = 5;
```

### Update All Users (Testing)
```sql
UPDATE users SET role = 'DEVELOPER' WHERE role = 'USER';
```

---

## 🔍 DIAGNOSTIC COMMANDS

### Find Your User
```sql
SELECT id, username, email, role FROM users ORDER BY created_at DESC;
```

### Check All Developers
```sql
SELECT username, email, role FROM users WHERE role = 'DEVELOPER';
```

### Check for Wrong Roles
```sql
SELECT username, email, role FROM users WHERE role LIKE 'ROLE_%';
```
**⚠️ If this returns any rows, those are WRONG!**

---

## ✅ CORRECT VALUES

```
Database:        DEVELOPER
JWT Token:       "DEVELOPER"
Spring Security: ROLE_DEVELOPER
```

## ❌ WRONG VALUES

```
Database:        ROLE_DEVELOPER  ← WRONG!
JWT Token:       "ROLE_DEVELOPER"  ← WRONG!
Spring Security: ROLE_ROLE_DEVELOPER  ← DOUBLE PREFIX!
```

---

## 🎯 ONE-LINE FIX

```sql
UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';
```

**Then logout and login again!**

---

## 📞 TROUBLESHOOTING

### Can't Connect to Database?
```bash
# Start PostgreSQL (Windows)
net start postgresql-x64-18

# Then connect
psql -U postgres -d devlance
```

### Don't Know Your Email?
```sql
SELECT username, email FROM users;
```

### Still Getting Error?
1. Check database role is `DEVELOPER` (not `ROLE_DEVELOPER`)
2. Logout completely
3. Clear browser cache
4. Login again
5. Try applying again

---

## ✅ SUCCESS CHECK

After fix, backend logs should show:
```
Role from token: DEVELOPER
Authority granted: ROLE_DEVELOPER
Has ROLE_DEVELOPER authority? true
Application created successfully: 1
```

---

**Status: ✅ READY TO USE**

Copy the commands above and run them!
