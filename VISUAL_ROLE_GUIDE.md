# 🎯 VISUAL GUIDE: Role Values in DevLance System

## ⚠️ CRITICAL UNDERSTANDING

**The database does NOT store "ROLE_" prefix!**

---

## ✅ CORRECT SYSTEM DESIGN

```
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE (PostgreSQL)                     │
│                                                              │
│  Column: role (VARCHAR/ENUM)                                │
│  Values: USER, CLIENT, DEVELOPER, ADMIN                     │
│          ^^^^  ^^^^^^  ^^^^^^^^^  ^^^^^                     │
│          NO "ROLE_" PREFIX!                                 │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ↓ User logs in
┌─────────────────────────────────────────────────────────────┐
│                    JWT TOKEN (JSON)                          │
│                                                              │
│  {                                                           │
│    "username": "john_doe",                                   │
│    "role": "DEVELOPER",  ← Still no prefix                  │
│    "userId": 5                                               │
│  }                                                           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ↓ Token sent with request
┌─────────────────────────────────────────────────────────────┐
│              JWT AUTHENTICATION FILTER                       │
│                                                              │
│  String role = jwtUtil.extractRole(token);                  │
│  // role = "DEVELOPER"                                       │
│                                                              │
│  SimpleGrantedAuthority authority =                          │
│      new SimpleGrantedAuthority("ROLE_" + role);            │
│  // Creates: "ROLE_DEVELOPER" ← Prefix added HERE!          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ↓ Authentication set
┌─────────────────────────────────────────────────────────────┐
│                 SPRING SECURITY CONTEXT                      │
│                                                              │
│  Authentication.getAuthorities()                             │
│  Returns: [ROLE_DEVELOPER]  ← With prefix                   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ↓ Request reaches controller
┌─────────────────────────────────────────────────────────────┐
│              APPLICATION CONTROLLER                          │
│                                                              │
│  boolean isDeveloper = auth.getAuthorities().stream()       │
│      .anyMatch(a -> a.getAuthority()                        │
│                      .equals("ROLE_DEVELOPER"));            │
│  // Checks for "ROLE_DEVELOPER" ← With prefix               │
│                                                              │
│  if (!isDeveloper) {                                         │
│      return "Only developers can submit applications";       │
│  }                                                           │
└─────────────────────────────────────────────────────────────┘
```

---

## ❌ COMMON MISTAKE

**Storing "ROLE_DEVELOPER" in database:**

```sql
-- ❌ WRONG!
UPDATE users SET role = 'ROLE_DEVELOPER' WHERE email = 'user@example.com';
```

**What happens:**
```
Database: ROLE_DEVELOPER
    ↓
JWT Token: "role": "ROLE_DEVELOPER"
    ↓
JWT Filter: Creates "ROLE_ROLE_DEVELOPER" ← DOUBLE PREFIX!
    ↓
Controller: Checks for "ROLE_DEVELOPER"
    ↓
❌ MISMATCH! Access Denied!
```

---

## ✅ CORRECT APPROACH

**Storing "DEVELOPER" in database:**

```sql
-- ✅ CORRECT!
UPDATE users SET role = 'DEVELOPER' WHERE email = 'user@example.com';
```

**What happens:**
```
Database: DEVELOPER
    ↓
JWT Token: "role": "DEVELOPER"
    ↓
JWT Filter: Creates "ROLE_DEVELOPER" ← Single prefix added
    ↓
Controller: Checks for "ROLE_DEVELOPER"
    ↓
✅ MATCH! Access Granted!
```

---

## 📊 ROLE VALUES REFERENCE

### Database Values (NO PREFIX)
```
┌──────────┬─────────────────────────────────┐
│   Role   │         Permissions             │
├──────────┼─────────────────────────────────┤
│ USER     │ Basic access only               │
│ CLIENT   │ Can post projects               │
│ DEVELOPER│ Can apply to projects           │
│ ADMIN    │ Full system access              │
└──────────┴─────────────────────────────────┘
```

### JWT Token Values (NO PREFIX)
```json
{
  "role": "USER"       // or
  "role": "CLIENT"     // or
  "role": "DEVELOPER"  // or
  "role": "ADMIN"
}
```

### Spring Security Authorities (WITH PREFIX)
```
ROLE_USER
ROLE_CLIENT
ROLE_DEVELOPER
ROLE_ADMIN
```

---

## 🔧 FIX COMMANDS

### Check Current Role
```sql
SELECT username, email, role FROM users WHERE email = 'your_email@example.com';
```

### Update to Developer (CORRECT)
```sql
UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';
```

### Verify Update
```sql
SELECT username, email, role FROM users WHERE email = 'your_email@example.com';
```

**Expected result:**
```
username  | email                | role
----------+----------------------+-----------
john_doe  | john@example.com     | DEVELOPER
```

**NOT:**
```
username  | email                | role
----------+----------------------+----------------
john_doe  | john@example.com     | ROLE_DEVELOPER  ❌ WRONG!
```

---

## 🔍 DEBUGGING CHECKLIST

### 1. Check Database Value
```sql
SELECT role FROM users WHERE email = 'your_email@example.com';
```
✅ Should return: `DEVELOPER`
❌ Should NOT return: `ROLE_DEVELOPER`

### 2. Check JWT Token
Decode your JWT token at https://jwt.io

✅ Should contain: `"role": "DEVELOPER"`
❌ Should NOT contain: `"role": "ROLE_DEVELOPER"`

### 3. Check Backend Logs
```
Role from token: DEVELOPER  ✅
Authority granted: ROLE_DEVELOPER  ✅
```

### 4. Check Controller Logs
```
Authorities from token: [ROLE_DEVELOPER]  ✅
Has ROLE_DEVELOPER authority? true  ✅
```

---

## 🎯 QUICK FIX SUMMARY

1. **Update database:**
   ```sql
   UPDATE users SET role = 'DEVELOPER' WHERE email = 'your_email@example.com';
   ```

2. **Logout from frontend**

3. **Login again** (generates new JWT token)

4. **Try applying** (should work!)

---

## ⚠️ IMPORTANT REMINDERS

1. **Database stores:** `DEVELOPER` (no prefix)
2. **JWT contains:** `"DEVELOPER"` (no prefix)
3. **Spring Security uses:** `ROLE_DEVELOPER` (with prefix)
4. **Prefix is added by:** JwtAuthenticationFilter
5. **Must logout/login:** After database update

---

## ✅ SUCCESS INDICATORS

When everything is correct:

```
✅ Database role: DEVELOPER
✅ JWT token: "role": "DEVELOPER"
✅ Spring authority: ROLE_DEVELOPER
✅ Backend logs: "Has ROLE_DEVELOPER authority? true"
✅ Application submitted successfully
✅ No "Your role: USER" error
```

---

## 📞 STILL CONFUSED?

**Remember this simple rule:**

> **Database and JWT = NO prefix**
> **Spring Security = WITH prefix**

The prefix is added automatically by the JWT filter. You never manually add it!

---

**Status: ✅ DEFINITIVE GUIDE COMPLETE**

Use `DEVELOPER` in database, NOT `ROLE_DEVELOPER`!
