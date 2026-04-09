# Application Submission - Troubleshooting Guide

## 🔍 Error: "Failed to submit application"

This guide will help you debug and fix the application submission issue.

---

## ✅ Step 1: Check Browser Console

1. Open DevTools (F12)
2. Go to Console tab
3. Click "Apply" on a project
4. Look for these logs:

```
=== APPLICATION SUBMISSION DEBUG ===
Project ID: 1
Token exists: true/false
Request data: {...}
```

---

## 🔧 Common Issues & Solutions

### Issue 1: No Token (Not Logged In)

**Console shows:**
```
Token exists: false
Token value: null
Error response status: 401
```

**Solution:**
- Login as DEVELOPER role
- Token will be stored in localStorage

**Verify:**
```javascript
// In browser console:
localStorage.getItem('token')
// Should return JWT token string
```

---

### Issue 2: Wrong Role (Not DEVELOPER)

**Console shows:**
```
Token exists: true
Error response status: 403
Response data: "Access Denied"
```

**Solution:**
- Must be logged in as DEVELOPER role
- Check role:
```javascript
JSON.parse(localStorage.getItem('user')).role
// Should be "DEVELOPER"
```

---

### Issue 3: Already Applied

**Console shows:**
```
Response status: 400
Response data: { message: "You have already applied to this project" }
```

**Solution:**
- You can only apply once per project
- Check your applications at `/developer/applications`

---

### Issue 4: Project Not Found

**Console shows:**
```
Response status: 400
Response data: { message: "Project not found" }
```

**Solution:**
- Project may have been deleted
- Refresh the Browse Projects page

---

### Issue 5: Validation Error

**Console shows:**
```
Response status: 400
Response data: { message: "Cover letter is required" }
```

**Solution:**
- Fill all required fields:
  - Cover Letter (required)
  - Bid Amount (required, > 0)
  - Delivery Time (required, > 0)

---

### Issue 6: Backend Not Running

**Console shows:**
```
Error message: Network Error
```

**Solution:**
```bash
cd devlance-backend
mvn spring-boot:run
```

---

## 📊 Backend Logs

When you submit an application, backend should log:

```
=== APPLICATION CONTROLLER DEBUG ===
Authenticated user: developer1
Request: CreateApplicationRequest(projectId=1, coverLetter=..., bidAmount=5000, deliveryTime=30)
User ID: 2
User role: DEVELOPER

=== CREATE APPLICATION DEBUG ===
Developer ID: 2
Project ID: 1
Cover Letter length: 150
Bid Amount: 5000
Delivery Time: 30
Project found: E-commerce Website
Project client ID: 1
Developer found: developer1
SUCCESS: Application saved with ID: 1
Application created successfully: 1
```

---

## 🧪 Test Request Manually

Use browser console:

```javascript
const token = localStorage.getItem('token');

fetch('http://localhost:8080/api/applications', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    projectId: 1,
    coverLetter: "I am interested in this project...",
    bidAmount: 5000,
    deliveryTime: 30
  })
})
.then(res => res.json())
.then(data => console.log('Success:', data))
.catch(err => console.error('Error:', err));
```

---

## 📋 Request/Response Format

### Request

**Endpoint:** `POST /api/applications`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <token>
```

**Body:**
```json
{
  "projectId": 1,
  "coverLetter": "I am a full-stack developer with 5 years of experience...",
  "bidAmount": 5000,
  "deliveryTime": 30
}
```

---

### Success Response

**Status:** 200 OK

**Body:**
```json
{
  "id": 1,
  "projectId": 1,
  "projectTitle": "E-commerce Website",
  "developerId": 2,
  "developerName": "John Doe",
  "developerEmail": "john@example.com",
  "coverLetter": "I am a full-stack developer...",
  "bidAmount": 5000,
  "deliveryTime": 30,
  "status": "PENDING",
  "createdAt": "2024-01-15T10:30:00"
}
```

---

### Error Response

**Status:** 400 Bad Request

**Body:**
```json
{
  "message": "You have already applied to this project"
}
```

OR

**Status:** 401 Unauthorized
```json
{
  "message": "Unauthorized"
}
```

OR

**Status:** 403 Forbidden
```json
{
  "message": "Access Denied"
}
```

---

## 🔍 Debug Checklist

### Frontend Checks

- [ ] Token exists in localStorage
- [ ] User role is DEVELOPER
- [ ] All form fields are filled
- [ ] Bid amount > 0
- [ ] Delivery time > 0
- [ ] Cover letter not empty
- [ ] Network tab shows POST request
- [ ] Request has Authorization header
- [ ] Request body has all fields

### Backend Checks

- [ ] Backend is running on port 8080
- [ ] Database is running
- [ ] User exists in database
- [ ] User role is DEVELOPER
- [ ] Project exists in database
- [ ] No duplicate application exists
- [ ] Backend logs show request received

---

## 🎯 Expected Flow

```
1. Developer fills application form
   ↓
2. Click "Submit Proposal"
   ↓
3. Frontend validates fields
   ↓
4. POST /api/applications with token
   ↓
5. Backend verifies token
   ↓
6. Backend extracts user ID
   ↓
7. Backend checks if already applied
   ↓
8. Backend verifies project exists
   ↓
9. Backend creates application
   ↓
10. Backend saves to database
   ↓
11. Backend returns success
   ↓
12. Frontend shows success message
   ↓
13. Modal closes
   ↓
14. Redirect to My Applications
```

---

## 🚨 If Still Failing

### Step 1: Check Database

```sql
-- Check if user exists and has correct role
SELECT id, username, role FROM users WHERE username = 'developer1';

-- Check if project exists
SELECT id, title, client_id FROM projects WHERE id = 1;

-- Check if application already exists
SELECT * FROM applications WHERE project_id = 1 AND developer_id = 2;
```

### Step 2: Check Backend Logs

Look for:
- Authentication errors
- Validation errors
- Database errors
- Stack traces

### Step 3: Check Network Tab

- Request URL: `http://localhost:8080/api/applications`
- Request Method: `POST`
- Status Code: Should be 200
- Request Headers: Should have `Authorization: Bearer ...`
- Request Payload: Should have all fields
- Response: Should have application data or error message

---

## ✅ Success Indicators

**Console:**
```
=== APPLICATION SUBMISSION DEBUG ===
Token exists: true
Request data: {...}
SUCCESS - Application submitted: { id: 1, ... }
```

**Alert:**
```
Application submitted successfully!
```

**Backend Logs:**
```
SUCCESS: Application saved with ID: 1
```

**Database:**
```sql
SELECT * FROM applications WHERE id = 1;
-- Should return the new application
```

**Result:**
- Modal closes
- Redirects to My Applications
- Application appears in list
- Client can see it in their dashboard

---

## 📞 Quick Fixes

### Fix 1: Re-login
```
1. Logout
2. Login as DEVELOPER
3. Try applying again
```

### Fix 2: Clear Storage
```javascript
localStorage.clear()
// Then login again
```

### Fix 3: Restart Backend
```bash
# Stop (Ctrl+C)
mvn spring-boot:run
```

### Fix 4: Check Database Connection
```bash
psql -U postgres -d devlance
\dt
SELECT COUNT(*) FROM applications;
```

---

**Use this guide to identify and fix the exact issue!**
