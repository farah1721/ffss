# 🧪 QUICK TESTING GUIDE

## ✅ PRE-FLIGHT CHECKLIST

### 1. Backend Running
```bash
cd Devlance/devlance-backend
mvn spring-boot:run
```
**Expected:** Server starts on http://localhost:8080

### 2. Frontend Running
```bash
cd Devlance/devlance-frontend
npm start
```
**Expected:** App opens on http://localhost:3000

---

## 🔐 TEST 1: LOGIN & REDIRECT

### Admin Login:
1. Go to http://localhost:3000/login
2. Enter credentials:
   - Username: `admin`
   - Password: `admin123`
3. Click "Sign In"

**Expected Result:**
- ✅ Redirects to `/admin`
- ✅ Admin dashboard loads
- ✅ Navbar shows full width
- ✅ Sidebar visible on left

### User Login:
1. Go to http://localhost:3000/login
2. Enter user credentials
3. Click "Sign In"

**Expected Result:**
- ✅ Redirects to `/user/dashboard`
- ✅ User dashboard loads
- ✅ Personal stats display

---

## 👥 TEST 2: USER MANAGEMENT

### Navigate:
http://localhost:3000/admin/users

### Test Create User:
1. Click "+ Add User" button
2. Fill form:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
   - Role: USER
3. Click "Create User"

**Expected Result:**
- ✅ Modal closes
- ✅ New user appears in table
- ✅ No errors in console

### Test Block/Unblock:
1. Find any user with "Active" status
2. Click 🚫 icon
3. Observe status change

**Expected Result:**
- ✅ Icon changes to ✅
- ✅ Status badge changes to "Banned"
- ✅ Backend updated (check console)

4. Click ✅ icon again

**Expected Result:**
- ✅ Icon changes back to 🚫
- ✅ Status badge changes to "Active"

### Test Edit User:
1. Click ✏️ icon on any user
2. Change name
3. Click "Save Changes"

**Expected Result:**
- ✅ Modal closes
- ✅ Name updated in table
- ✅ No errors

### Test Delete User:
1. Click 🗑️ icon on any user
2. Confirm deletion

**Expected Result:**
- ✅ Confirmation modal appears
- ✅ User removed from table
- ✅ Backend updated

---

## 💼 TEST 3: PROJECT MANAGEMENT

### Navigate:
http://localhost:3000/admin/projects

### Test View Projects:
**Expected Result:**
- ✅ Projects load from backend
- ✅ Stats display (Total, Active, Inactive)
- ✅ Cards show project details
- ✅ Images or placeholders display

### Test Toggle Status:
1. Find project with "Active" status
2. Click "🚫 Deactivate" button

**Expected Result:**
- ✅ Button changes to "✅ Activate"
- ✅ Status badge updates
- ✅ Stats recalculate

### Test Delete Project:
1. Click "🗑️ Delete" button
2. Confirm deletion

**Expected Result:**
- ✅ Confirmation modal appears
- ✅ Project removed from grid
- ✅ Stats update

---

## 🏠 TEST 4: USER DASHBOARD

### Navigate:
http://localhost:3000/user/dashboard

### Test Dashboard Load:
**Expected Result:**
- ✅ Welcome message with username
- ✅ Stats cards display
- ✅ Recent projects section
- ✅ Recent activity timeline
- ✅ Notifications preview

### Test My Projects:
1. Click "My Projects" in sidebar
2. Click "+ Create Project"
3. Fill form:
   - Title: Test Project
   - Description: Test description
   - Technologies: React, Node.js
   - Budget: 1000
4. Click "Create Project"

**Expected Result:**
- ✅ Modal closes
- ✅ New project appears in grid
- ✅ Backend creates project

### Test Save Project:
1. Click "⭐ Save" on any project

**Expected Result:**
- ✅ Alert: "Project saved to favorites!"
- ✅ Project added to saved list

### Test Delete Project:
1. Click "🗑️ Delete" on any project
2. Confirm deletion

**Expected Result:**
- ✅ Project removed from list
- ✅ Backend deletes project

---

## 🎨 TEST 5: LAYOUT STABILITY

### Test Navigation:
1. Navigate between pages:
   - Dashboard → Users → Projects → Blog → Messages
2. Observe layout

**Expected Result:**
- ✅ Navbar stays full width
- ✅ Sidebar doesn't jump
- ✅ Content area stable
- ✅ No layout shifts
- ✅ Smooth transitions

### Test Sidebar Collapse:
1. Click hamburger menu (☰)
2. Observe sidebar collapse
3. Click again to expand

**Expected Result:**
- ✅ Sidebar collapses smoothly
- ✅ Content area expands
- ✅ Icons remain visible
- ✅ Labels hide when collapsed

### Test Mobile View:
1. Resize browser to mobile width
2. Click mobile menu button

**Expected Result:**
- ✅ Sidebar slides in from left
- ✅ Overlay appears
- ✅ Click overlay to close
- ✅ Responsive layout works

---

## 🔍 TEST 6: SEARCH & FILTERS

### User Management:
1. Go to Admin → Users
2. Type in search box: "admin"

**Expected Result:**
- ✅ Table filters to matching users
- ✅ Real-time search works

3. Select role filter: "ADMIN"

**Expected Result:**
- ✅ Only admin users show
- ✅ Count updates

4. Select status filter: "Active"

**Expected Result:**
- ✅ Only active users show
- ✅ Filters combine correctly

---

## 📊 TEST 7: DASHBOARD STATS

### Admin Dashboard:
1. Go to http://localhost:3000/admin

**Expected Result:**
- ✅ Total Users count
- ✅ Total Projects count
- ✅ Active Projects count
- ✅ Recent activity list
- ✅ Charts display (if implemented)

### User Dashboard:
1. Go to http://localhost:3000/user/dashboard

**Expected Result:**
- ✅ Total Projects count
- ✅ Active Projects count
- ✅ Completed Projects count
- ✅ Pending Projects count
- ✅ Recent projects preview

---

## 🔔 TEST 8: NOTIFICATIONS

### User Dashboard:
1. Click "Notifications" in sidebar

**Expected Result:**
- ✅ Notifications list loads
- ✅ Unread notifications highlighted
- ✅ Click to mark as read
- ✅ Delete button works

---

## 👤 TEST 9: PROFILE MANAGEMENT

### User Dashboard:
1. Click "Profile" in sidebar
2. Click "Edit Profile"
3. Change name
4. Click "Save"

**Expected Result:**
- ✅ Profile updates
- ✅ Name changes in navbar
- ✅ Backend saves changes

---

## 🚪 TEST 10: LOGOUT

### From Any Page:
1. Click profile dropdown
2. Click "Logout"

**Expected Result:**
- ✅ Redirects to /login
- ✅ Token removed from localStorage
- ✅ Cannot access protected routes

---

## ✅ CONSOLE CHECKS

### Open Browser Console (F12)

**Should NOT see:**
- ❌ TypeScript errors
- ❌ 404 errors
- ❌ CORS errors
- ❌ Undefined errors
- ❌ Network failures

**Should see:**
- ✅ Successful API calls (200 OK)
- ✅ Clean console logs
- ✅ Proper data loading

---

## 🎯 QUICK VERIFICATION COMMANDS

### Check Backend Health:
```bash
curl http://localhost:8080/api/admin/users
```
**Expected:** JSON response with users

### Check Frontend Build:
```bash
cd devlance-frontend
npm run build
```
**Expected:** Build succeeds without errors

---

## 🐛 TROUBLESHOOTING

### Backend Not Starting:
```bash
# Check if port 8080 is in use
netstat -ano | findstr :8080

# Kill process if needed
taskkill /PID <PID> /F

# Restart backend
mvn spring-boot:run
```

### Frontend Not Starting:
```bash
# Clear cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Start again
npm start
```

### Database Issues:
```bash
# Check PostgreSQL is running
psql -U postgres -d devlance

# Verify tables exist
\dt

# Check data
SELECT * FROM users;
SELECT * FROM projects;
```

---

## ✅ SUCCESS CRITERIA

### All Tests Pass If:
- [x] Login redirects correctly
- [x] Admin panel loads without errors
- [x] User dashboard loads without errors
- [x] All CRUD operations work
- [x] Block/Unblock toggles correctly
- [x] Layout remains stable
- [x] No console errors
- [x] Backend responds to all requests
- [x] UI is professional and smooth
- [x] All buttons and icons work

---

## 🎉 FINAL VERIFICATION

### Run This Checklist:
1. ✅ Backend running on :8080
2. ✅ Frontend running on :3000
3. ✅ Login works for admin
4. ✅ Login works for user
5. ✅ Admin can manage users
6. ✅ Admin can view projects
7. ✅ User can create projects
8. ✅ User can view dashboard
9. ✅ All icons clickable
10. ✅ No layout issues
11. ✅ No console errors
12. ✅ Logout works

**If all checked: ✅ SYSTEM IS PRODUCTION READY**

---

**Testing Time:** ~15 minutes
**Last Updated:** 2026-04-03
**Status:** ✅ READY FOR TESTING
