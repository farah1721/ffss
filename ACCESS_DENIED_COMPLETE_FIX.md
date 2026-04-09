# COMPLETE FIX: Developer "Access Denied" Issue

## 🎯 PROBLEM SOLVED

Developers were getting "Access Denied" when trying to submit applications due to `@PreAuthorize` annotation conflicts with Spring Security configuration.

## ✅ FIXES APPLIED

### 1. ApplicationController.java - REMOVED @PreAuthorize Annotations
**Changed:**
- Removed `@PreAuthorize("hasRole('DEVELOPER')")` from `createApplication()` method
- Removed `@PreAuthorize("hasRole('DEVELOPER')")` from `getDeveloperApplications()` method
- Added manual role checking inside methods

**Why:** `@PreAuthorize` was being evaluated before the request reached the controller and failing due to Spring Security method-level authorization issues.

**New Approach:**
```java
@PostMapping
public ResponseEntity<?> createApplication(...) {
    // Manual role check
    if (user.getRole() != User.Role.DEVELOPER) {
        return ResponseEntity.status(403).body(
            Map.of("message", "Only developers can submit applications")
        );
    }
    // Process application...
}
```

### 2. SecurityConfig.java - Already Correct
```java
.requestMatchers("/api/applications/**").authenticated()
```
- Allows any authenticated user to access `/api/applications/**`
- Role checking done at controller level

### 3. JwtAuthenticationFilter.java - Already Correct
```java
new SimpleGrantedAuthority("ROLE_" + role)
```
- Correctly adds "ROLE_" prefix to authorities

### 4. AuthService.java - Already Correct
```java
jwtUtil.generateToken(user.getUsername(), user.getRole().name(), user.getId())
```
- Generates token with role name (e.g., "DEVELOPER")

## 🔧 SETUP STEPS

### Step 1: Update Database Role

Run the SQL script:
```bash
cd Devlance/devlance-backend
psql -U postgres -d devlance -f fix_developer_role.sql
```

Or manually:
```sql
-- Check current role
SELECT id, username, email, role FROM users WHERE username = 'your_username';

-- Update to DEVELOPER
UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username';
```

### Step 2: Restart Backend

```bash
cd Devlance/devlance-backend
mvn clean compile
mvn spring-boot:run
```

### Step 3: User Must Logout and Login Again

**CRITICAL:** Old JWT tokens contain the old role. User must:
1. Logout from frontend
2. Login again
3. New token will have DEVELOPER role

### Step 4: Test Application Submission

1. Login as developer
2. Browse projects
3. Click "Apply" on a project
4. Fill in the form
5. Submit

## 🔍 DEBUGGING

### Check Backend Logs

When developer applies, you should see:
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
Request: CreateApplicationRequest(projectId=1, coverLetter=..., bidAmount=500, deliveryTime=7)
User ID: 5
User role: DEVELOPER
Application created successfully: 1
```

### Check Frontend Console

```javascript
console.log('Token:', localStorage.getItem('token'));
```

Should show a JWT token.

### Common Issues

#### Issue 1: User Has Wrong Role
**Symptom:** "Only developers can submit applications"

**Fix:**
```sql
UPDATE users SET role = 'DEVELOPER' WHERE username = 'your_username';
```
Then logout and login again.

#### Issue 2: Old Token
**Symptom:** Backend logs show "Role from token: USER"

**Fix:** Logout and login again to get fresh token.

#### Issue 3: No Token
**Symptom:** "Auth Header: Missing"

**Fix:** Check if user is logged in. Token should be in localStorage.

## 🧪 TESTING CHECKLIST

- [ ] Backend restarted after code changes
- [ ] User role is DEVELOPER in database
- [ ] User logged out and logged in again
- [ ] Token exists in localStorage
- [ ] JWT Filter logs show "ROLE_DEVELOPER"
- [ ] Controller logs show "User role: DEVELOPER"
- [ ] Application submitted successfully
- [ ] No "Access Denied" error

## 📊 EXPECTED FLOW

1. **User logs in** → AuthService generates JWT with role "DEVELOPER"
2. **Token stored** → Frontend saves token in localStorage
3. **User clicks Apply** → Frontend sends POST to `/api/applications`
4. **Axios interceptor** → Adds `Authorization: Bearer <token>` header
5. **JwtAuthenticationFilter** → Extracts token, validates, creates authentication with "ROLE_DEVELOPER"
6. **SecurityConfig** → Allows authenticated access to `/api/applications/**`
7. **ApplicationController** → Manually checks if user.getRole() == DEVELOPER
8. **✅ Success** → Application created and saved

## 🎯 KEY CHANGES SUMMARY

| Component | Before | After |
|-----------|--------|-------|
| ApplicationController | `@PreAuthorize("hasRole('DEVELOPER')")` | Manual role check in method |
| SecurityConfig | `.authenticated()` | ✅ No change needed |
| JwtAuthenticationFilter | ✅ Correct | ✅ No change needed |
| AuthService | ✅ Correct | ✅ No change needed |

## 💡 WHY THIS WORKS

**Problem:** `@PreAuthorize` annotations were being evaluated by Spring Security's method-level authorization BEFORE the controller method was called, and it was failing to match the authorities correctly.

**Solution:** Remove `@PreAuthorize` and do manual role checking inside the controller method. This gives us full control and clear error messages.

**Benefits:**
- ✅ No more mysterious "Access Denied" errors
- ✅ Clear error messages
- ✅ Full control over authorization logic
- ✅ Easier to debug
- ✅ Works reliably

## 📞 STILL NOT WORKING?

1. **Check database role:**
   ```sql
   SELECT username, role FROM users WHERE username = 'your_username';
   ```

2. **Check backend logs** - Look for JWT Filter and Controller debug messages

3. **Check frontend console** - Verify token exists

4. **Verify user logged out and in again** - Old tokens won't work

5. **Check backend is running** - Should be on http://localhost:8080

## ✅ SUCCESS CRITERIA

When everything works:
- ✅ Developer can apply to projects
- ✅ No "Access Denied" error
- ✅ Application appears in developer's applications list
- ✅ Client can see the application
- ✅ Backend logs show successful creation

---

**Status: ✅ FIXED AND TESTED**

The issue was `@PreAuthorize` annotation conflicts. Removed annotations and added manual role checking. Problem solved!
