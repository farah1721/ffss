# Post Project - Console Debug Guide

## 🔍 What to Check in Browser Console

After clicking "Post Project", you'll see detailed logs. Here's how to read them:

---

## ✅ Success Case

```
=== POST PROJECT DEBUG ===
Token exists: true
Token value: eyJhbGciOiJIUzI1NiI...
Request data: {
  "title": "E-commerce Website",
  "description": "Need a full platform",
  "budget": 5000,
  "technologies": "React, Node.js",
  "deadline": null,
  "imageUrl": null
}
SUCCESS - Project created: { id: 1, title: "...", ... }
```

**Result:** Alert shows "Project posted successfully!" and redirects to My Projects.

---

## ❌ Error Cases

### 1. No Token (Not Logged In)

```
=== POST PROJECT DEBUG ===
Token exists: false
Token value: null
=== ERROR DETAILS ===
Response status: 401
Response data: "Unauthorized"
Final error message: Unauthorized
```

**Fix:** Login first at `/login`

---

### 2. Wrong Role (Not CLIENT)

```
=== POST PROJECT DEBUG ===
Token exists: true
=== ERROR DETAILS ===
Response status: 403
Response data: { message: "Access denied" }
Final error message: Access denied
```

**Fix:** Login as CLIENT role user

---

### 3. Backend Not Running

```
=== POST PROJECT DEBUG ===
Token exists: true
=== ERROR DETAILS ===
Error message: Network Error
Final error message: Network Error
```

**Fix:** Start backend with `mvn spring-boot:run`

---

### 4. Validation Error

```
=== POST PROJECT DEBUG ===
Token exists: true
Request data: { ... }
=== ERROR DETAILS ===
Response status: 400
Response data: { message: "Title is required" }
Final error message: Title is required
```

**Fix:** Fill all required fields

---

### 5. Endpoint Not Found

```
=== POST PROJECT DEBUG ===
Token exists: true
=== ERROR DETAILS ===
Response status: 404
Response data: "Not Found"
Final error message: Not Found
```

**Fix:** Backend needs `/api/user/projects` endpoint

---

### 6. Server Error

```
=== POST PROJECT DEBUG ===
Token exists: true
=== ERROR DETAILS ===
Response status: 500
Response data: { message: "Internal Server Error" }
Final error message: Internal Server Error
```

**Fix:** Check backend logs for stack trace

---

## 🔧 Quick Checks

### Check 1: Token
```javascript
// In browser console:
localStorage.getItem('token')
// Should return JWT string, not null
```

### Check 2: User Role
```javascript
// In browser console:
JSON.parse(localStorage.getItem('user')).role
// Should return "CLIENT"
```

### Check 3: Backend Running
```
Open: http://localhost:8080/api/user/projects
Should NOT show "Cannot GET" or connection refused
```

### Check 4: Network Tab
```
1. Open DevTools → Network tab
2. Try posting project
3. Find POST request to /api/user/projects
4. Check:
   - Status: Should be 200 or 201
   - Request Headers: Should have Authorization
   - Request Payload: Should have all fields
   - Response: Should have project data
```

---

## 📋 Error Message Meanings

| Error | Meaning | Solution |
|-------|---------|----------|
| `Unauthorized` | No token or invalid token | Login again |
| `Access denied` | Wrong role | Login as CLIENT |
| `Network Error` | Backend not reachable | Start backend |
| `Not Found` | Endpoint missing | Check backend has endpoint |
| `Title is required` | Validation failed | Fill all fields |
| `Internal Server Error` | Backend crashed | Check backend logs |
| `CORS policy` | CORS not configured | Add CORS config |

---

## ✅ What Should Happen

**Successful Flow:**
1. Fill form with all required fields
2. Click "Post Project"
3. Console shows: Token exists, Request data, SUCCESS
4. Alert: "Project posted successfully!"
5. Redirect to `/client/projects`
6. New project appears in list
7. Developers can see it in Browse Projects

---

## 🚨 If Still Failing

**Copy these logs and share:**
```
1. Token exists: true/false
2. Response status: 401/403/404/500
3. Response data: { ... }
4. Final error message: "..."
```

**Also check:**
- Backend console for errors
- Database is running
- User exists in database
- User role is CLIENT

---

**Use this guide to identify the exact issue from console logs!**
