# User Panel - Quick Testing Guide

## 🚀 Quick Start

### 1. Start Backend
```bash
cd Devlance/devlance-backend
mvn spring-boot:run
```
Backend runs on: http://localhost:8080

### 2. Start Frontend
```bash
cd Devlance/devlance-frontend
npm start
```
Frontend runs on: http://localhost:3000

### 3. Access User Panel
- Login: http://localhost:3000/login
- User Dashboard: http://localhost:3000/user/dashboard

---

## ✅ Testing Checklist

### Dashboard Page (`/user/dashboard`)
- [ ] Stats cards show real numbers
- [ ] Recent activity displays (if any)
- [ ] Notifications show unread items
- [ ] Quick action buttons work

**Expected Behavior:**
- Stats load from backend
- Activity feed shows last 5 items
- Notifications show unread only
- Buttons navigate to correct pages

---

### My Projects Page (`/user/projects`)

#### Create Project
- [ ] Click "+ New Project" button
- [ ] Fill in form (Title, Description required)
- [ ] Click "Save"
- [ ] Project appears in list immediately

#### Edit Project
- [ ] Click "Edit" on any project
- [ ] Modify fields
- [ ] Click "Save"
- [ ] Changes reflect immediately

#### Delete Project
- [ ] Click "Delete" on any project
- [ ] Confirm deletion
- [ ] Project removed from list immediately

#### Change Status
- [ ] Use status dropdown
- [ ] Select PENDING, ONGOING, or COMPLETED
- [ ] Status updates immediately

**Expected Behavior:**
- All actions work without page reload
- UI updates instantly
- No errors in console

---

### Notifications & Support (`/user/support`)

#### View Notifications
- [ ] All notifications load
- [ ] Unread notifications highlighted
- [ ] Timestamps display correctly

#### Mark as Read
- [ ] Click "Mark as Read" on unread notification
- [ ] Notification style changes to "read"
- [ ] Button disappears

#### Delete Notification
- [ ] Click "Delete" button
- [ ] Notification removed immediately

**Expected Behavior:**
- Instant UI updates
- No page reload needed

---

### Profile Page (`/user/profile`)

#### View Profile
- [ ] Name displays
- [ ] Email displays
- [ ] Username displays
- [ ] Role displays

#### Edit Profile
- [ ] Click "Edit Profile"
- [ ] Modify name or email
- [ ] Click "Save"
- [ ] Success message appears
- [ ] Profile updates

**Expected Behavior:**
- Profile loads on page mount
- Updates save to backend
- Success feedback shown

---

### Messages Page (`/user/messages`)
- [ ] Message activities display
- [ ] Empty state shows if no messages

---

### Transactions Page (`/user/transactions`)
- [ ] Placeholder message displays

---

## 🐛 Common Issues & Solutions

### Issue: "Loading..." never ends
**Solution:** Check if backend is running on port 8080

### Issue: 401 Unauthorized
**Solution:** 
1. Check if logged in
2. Check if token exists in localStorage
3. Re-login if needed

### Issue: Empty data everywhere
**Solution:**
1. Create some test data first
2. Use Projects page to create projects
3. Backend might not have seed data

### Issue: CORS errors
**Solution:** Backend already configured for CORS, restart backend

---

## 🧪 Test Scenarios

### Scenario 1: New User
1. Login as new user
2. Dashboard shows 0 projects
3. Create first project
4. Dashboard updates to show 1 project
5. Project appears in My Projects

### Scenario 2: Project Management
1. Create 3 projects
2. Edit one project
3. Change status of another
4. Delete one project
5. Verify all actions work instantly

### Scenario 3: Notifications
1. Check notifications page
2. Mark some as read
3. Delete some
4. Verify dashboard notification count updates

---

## 📊 Expected API Calls

### On Dashboard Load:
```
GET /api/user/dashboard/stats
GET /api/user/activity
GET /api/user/notifications
```

### On Projects Page Load:
```
GET /api/user/projects
```

### On Create Project:
```
POST /api/user/projects
```

### On Edit Project:
```
PUT /api/user/projects/{id}
```

### On Delete Project:
```
DELETE /api/user/projects/{id}
```

### On Status Change:
```
PATCH /api/user/projects/{id}/status
```

---

## ✅ Success Criteria

### Dashboard
- ✅ Stats load and display correctly
- ✅ Activity feed shows recent actions
- ✅ Notifications show unread items
- ✅ No console errors

### Projects
- ✅ CRUD operations work
- ✅ UI updates instantly
- ✅ No page reloads
- ✅ Status changes work

### Notifications
- ✅ Load correctly
- ✅ Mark as read works
- ✅ Delete works
- ✅ UI updates instantly

### Profile
- ✅ Loads user data
- ✅ Edit and save works
- ✅ Success feedback shown

---

## 🔍 Debugging Tips

### Check Browser Console
- Look for API errors
- Check network tab for failed requests
- Verify response data structure

### Check Backend Logs
- Look for exceptions
- Verify endpoints are being hit
- Check authentication

### Verify Token
```javascript
// In browser console
localStorage.getItem('token')
```

### Check User Data
```javascript
// In browser console
localStorage.getItem('user')
```

---

## 📞 Support

If issues persist:
1. Clear browser cache
2. Clear localStorage
3. Restart both backend and frontend
4. Re-login

---

**Status: Ready for Testing** ✅
