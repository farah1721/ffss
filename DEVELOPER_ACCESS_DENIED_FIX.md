# Developer Application "Access Denied" - Troubleshooting Guide

## Problem
Developers getting "Access Denied" error when trying to submit applications to projects.

## Root Cause Analysis

This is a **Spring Security Authorization** issue. The error occurs when:
1. SecurityConfig doesn't allow the endpoint
2. User doesn't have the required role (ROLE_DEVELOPER)
3. JWT token doesn't contain the correct role
4. @PreAuthorize annotation blocks access

## ✅ FIXES APPLIED

### 1. SecurityConfig.java - Updated Endpoint Permissions
```java
.requestMatchers("/api/applications/**").authenticated()
```
- Allows authenticated users to access `/api/applications/**`
- Role-specific checks handled by `@PreAuthorize` annotations

### 2. ApplicationController.java - Enhanced Debug Logging
```java
System.out.println("Authorities: " + authentication.getAuthorities());
```
- Logs user authorities to verify ROLE_DEVELOPER is present

### 3. JwtAuthenticationFilter.java - Comprehensive Debug Logging
- Logs request URI, token presence, username, role, and authorities
- Helps trace authentication flow

### 4. CustomAccessDeniedHandler.java - NEW
- Custom handler to log detailed access denied information
- Shows exactly why access was denied

## 🔍 DEBUGGING STEPS

### Step 1: Restart Backend
```bash
cd Devlance/devlance-backend
mvn spring-boot:run
```

### Step 2: Check Console Logs When Developer Applies

You should see:
```
=== JWT FILTER DEBUG ===
Request URI: /api/applications
Auth Header: Present
Token: eyJhbGciOiJIUzI1Ni...
Username: developer_username
Role from token: DEVELOPER
Authority granted: ROLE_DEVELOPER
Authentication set successfully

=== APPLICATION CONTROLLER DEBUG ===
Authenticated user: developer_username
Authorities: [ROLE_DEVELOPER]
Request: CreateApplicationRequest(...)
```

### Step 3: If Access Denied, Check Error Logs
```
=== ACCESS DENIED DEBUG ===
Request URI: /api/applications
Request Method: POST
User: developer_username
Authorities: [ROLE_USER]  <-- WRONG! Should be ROLE_DEVELOPER
Is Authenticated: true
Exception: Access Denied
```

## 🔧 COMMON ISSUES & FIXES

### Issue 1: User Has Wrong Role in Database
**Symptom:** Authorities show `[ROLE_USER]` instead of `[ROLE_DEVELOPER]`

**Fix:**
```sql
-- Check user role
SELECT id, username, role FROM users WHERE username = 'your_developer_username';

-- Update to DEVELOPER role
UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_developer_username';
```

### Issue 2: JWT Token Contains Wrong Role
**Symptom:** "Role from token: USER" instead of "DEVELOPER"

**Fix:** User needs to **logout and login again** to get a new token with correct role

### Issue 3: No Token Sent from Frontend
**Symptom:** "Auth Header: Missing"

**Fix:** Check browser console - token should be in localStorage
```javascript
console.log('Token:', localStorage.getItem('token'));
```

### Issue 4: Token Validation Failed
**Symptom:** "Token validation FAILED"

**Fix:** Token expired or invalid - user needs to login again

## 🧪 TEMPORARY TEST (IMPORTANT)

To isolate the issue, temporarily disable security for applications endpoint:

**SecurityConfig.java:**
```java
.requestMatchers("/api/applications/**").permitAll()  // TEMP TEST ONLY
```

**If this works:**
- ✅ Backend logic is correct
- ❌ Problem is 100% role/authorization
- Check user role in database
- Check JWT token role claim

**If this still fails:**
- Problem is in ApplicationService or ApplicationController logic
- Check backend error logs

**REMEMBER:** Remove `.permitAll()` after testing!

## ✅ EXPECTED FLOW

1. Developer logs in → JWT token generated with `role: "DEVELOPER"`
2. Token stored in localStorage
3. Developer clicks "Apply" → Frontend sends POST to `/api/applications`
4. Axios interceptor adds `Authorization: Bearer <token>` header
5. JwtAuthenticationFilter extracts token → validates → sets authentication with `ROLE_DEVELOPER`
6. SecurityConfig allows authenticated access to `/api/applications/**`
7. ApplicationController `@PreAuthorize("hasRole('DEVELOPER')")` checks for ROLE_DEVELOPER
8. ✅ Access granted → Application created

## 📋 VERIFICATION CHECKLIST

- [ ] Backend restarted after SecurityConfig changes
- [ ] User has DEVELOPER role in database
- [ ] User logged out and logged in again (fresh token)
- [ ] Token exists in localStorage
- [ ] JWT Filter logs show "ROLE_DEVELOPER"
- [ ] ApplicationController logs show authorities
- [ ] No "ACCESS DENIED DEBUG" logs appear

## 🎯 QUICK FIX SUMMARY

**Most Common Solution:**
1. Update user role to DEVELOPER in database
2. User logout and login again
3. Try applying to project again

**SQL Quick Fix:**
```sql
UPDATE users SET role = 'DEVELOPER' WHERE email = 'developer@example.com';
```

## 📞 Still Not Working?

Check these logs in order:
1. JWT Filter logs - Is token being processed?
2. ApplicationController logs - What authorities are present?
3. Access Denied logs - Why was access denied?
4. Database - What is the user's actual role?

The logs will tell you exactly where the problem is!
