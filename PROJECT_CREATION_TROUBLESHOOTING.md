# Project Creation Error - Troubleshooting Guide

## 🔍 Error: "Failed to post project"

This guide will help you identify and fix the issue.

---

## ✅ Step 1: Check Browser Console

1. Open browser DevTools (F12)
2. Go to Console tab
3. Try creating a project again
4. Look for these logs:

```
Token exists: true/false
Sending project data: {...}
Error response status: 401/403/500
Error response data: {...}
```

---

## 🔧 Common Issues & Solutions

### Issue 1: Token Missing (401 Unauthorized)

**Console shows:**
```
Token exists: false
Error response status: 401
```

**Solution:**
```typescript
// You need to login first
// Go to /login and login as CLIENT role
// Token will be stored in localStorage
```

**Verify token:**
```javascript
// In browser console:
localStorage.getItem('token')
// Should return a JWT token string
```

---

### Issue 2: Wrong Role (403 Forbidden)

**Console shows:**
```
Error response status: 403
```

**Solution:**
- You must be logged in as CLIENT role
- Check your user role:
```javascript
// In browser console:
const user = JSON.parse(localStorage.getItem('user'));
console.log(user.role); // Should be "CLIENT"
```

---

### Issue 3: Backend Not Running (Network Error)

**Console shows:**
```
Error message: Network Error
```

**Solution:**
```bash
# Start the backend
cd devlance-backend
mvn spring-boot:run

# Backend should run on http://localhost:8080
```

---

### Issue 4: CORS Error

**Console shows:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
Backend needs CORS configuration:

```java
@Configuration
public class WebConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                    .allowedOrigins("http://localhost:3000")
                    .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH")
                    .allowedHeaders("*")
                    .allowCredentials(true);
            }
        };
    }
}
```

---

### Issue 5: Endpoint Not Found (404)

**Console shows:**
```
Error response status: 404
```

**Solution:**
Backend must have this endpoint:

```java
@RestController
@RequestMapping("/api/user")
public class UserProjectController {
    
    @PostMapping("/projects")
    public ResponseEntity<Project> createProject(
        @RequestBody ProjectDTO dto,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        // Implementation
    }
}
```

**Verify endpoint exists:**
```bash
# Check backend logs for:
Mapped "{[/api/user/projects],methods=[POST]}"
```

---

### Issue 6: Validation Error (400 Bad Request)

**Console shows:**
```
Error response status: 400
Error response data: "Title is required"
```

**Solution:**
- Check all required fields are filled
- Check field names match backend DTO:

**Frontend sends:**
```json
{
  "title": "...",
  "description": "...",
  "budget": 5000,
  "technologies": "...",
  "deadline": "2024-03-01",
  "imageUrl": "..."
}
```

**Backend expects:**
```java
public class ProjectDTO {
    private String title;        // ✅ Match
    private String description;  // ✅ Match
    private Double budget;       // ✅ Match (Number converts to Double)
    private String technologies; // ✅ Match
    private String deadline;     // ✅ Match
    private String imageUrl;     // ✅ Match
}
```

---

### Issue 7: Server Error (500)

**Console shows:**
```
Error response status: 500
Error response data: "Internal Server Error"
```

**Solution:**
Check backend logs for stack trace:

```bash
# Backend console will show:
java.lang.NullPointerException
  at com.devlance.controller.UserProjectController.createProject
```

Common causes:
- Database connection failed
- Missing required field in backend
- JWT parsing error

---

## 🧪 Test Request Manually

Use browser console or Postman:

```javascript
// In browser console (after login):
const token = localStorage.getItem('token');

fetch('http://localhost:8080/api/user/projects', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    title: "Test Project",
    description: "Test Description",
    budget: 1000,
    technologies: "React, Node.js"
  })
})
.then(res => res.json())
.then(data => console.log('Success:', data))
.catch(err => console.error('Error:', err));
```

---

## 📋 Checklist

Before creating a project, verify:

- [ ] Backend is running on http://localhost:8080
- [ ] Frontend is running on http://localhost:3000
- [ ] You are logged in (token exists in localStorage)
- [ ] Your role is CLIENT
- [ ] All required fields are filled:
  - [ ] Title
  - [ ] Description
  - [ ] Budget
  - [ ] Technologies
- [ ] Browser console shows no CORS errors
- [ ] Network tab shows request is sent

---

## 🔍 Debug Steps

### Step 1: Check Token
```javascript
// Browser console:
localStorage.getItem('token')
// Should return: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### Step 2: Check User
```javascript
// Browser console:
JSON.parse(localStorage.getItem('user'))
// Should return: { id: 1, username: "client1", role: "CLIENT", ... }
```

### Step 3: Check Request
Open Network tab → Try creating project → Check:
- Request URL: `http://localhost:8080/api/user/projects`
- Request Method: `POST`
- Request Headers: `Authorization: Bearer ...`
- Request Payload: `{ title, description, budget, ... }`

### Step 4: Check Response
- Status Code: Should be 200 or 201
- Response Body: Should contain created project
- If error: Check response body for error message

---

## 🎯 Expected Flow

```
1. User fills form
   ↓
2. Click "Post Project"
   ↓
3. Frontend sends POST /api/user/projects
   ↓
4. Backend receives request
   ↓
5. Backend extracts userId from JWT
   ↓
6. Backend creates project with clientId = userId
   ↓
7. Backend saves to database
   ↓
8. Backend returns 201 Created
   ↓
9. Frontend shows success message
   ↓
10. Redirect to /client/projects
```

---

## 🚨 If Still Not Working

1. **Check backend logs** for exact error
2. **Check database** - is it running?
3. **Check JWT secret** - matches between frontend/backend?
4. **Check user exists** in database
5. **Check user role** is CLIENT

---

## 📞 Quick Fixes

### Fix 1: Re-login
```
1. Logout
2. Login again as CLIENT
3. Try creating project
```

### Fix 2: Clear Storage
```javascript
// Browser console:
localStorage.clear()
// Then login again
```

### Fix 3: Restart Backend
```bash
# Stop backend (Ctrl+C)
# Start again
mvn spring-boot:run
```

### Fix 4: Check Database
```sql
-- Connect to database
psql -U postgres -d devlance

-- Check if users table exists
\dt

-- Check if your user exists
SELECT * FROM users WHERE role = 'CLIENT';
```

---

## ✅ Success Indicators

When it works, you'll see:

**Console:**
```
Token exists: true
Sending project data: {...}
Project created successfully: { id: 1, title: "...", ... }
```

**Alert:**
```
Project posted successfully!
```

**Result:**
- Redirected to /client/projects
- New project appears in list
- Project saved in database
- Developers can see it in Browse Projects

---

**Use this guide to identify the exact issue and fix it!**
