# Project Management - Quick Reference

## 🚀 How to Test

### 1. Start Backend
```bash
cd Devlance/devlance-backend
mvn spring-boot:run
```

### 2. Start Frontend
```bash
cd Devlance/devlance-frontend
npm start
```

### 3. Login as Admin
- URL: http://localhost:3000/login
- Username: `admin`
- Password: `admin123`

### 4. Navigate to Projects
- URL: http://localhost:3000/admin/projects
- Or click "Projects" in sidebar

## ✅ Test Scenarios

### Add Project
1. Click "➕ Add Project"
2. Fill form:
   - Title: "E-Commerce Platform"
   - Description: "Full-stack online shopping solution"
   - Image URL: "https://via.placeholder.com/400x200"
   - Technologies: "React, Node.js, MongoDB"
   - Status: "Active"
3. Click "Create Project"
4. ✅ Card appears in grid

### Edit Project
1. Click ✏️ on any card
2. Modify fields
3. Click "Update Project"
4. ✅ Card updates instantly

### Toggle Status
1. Find Active project (shows 🚫 icon)
2. Click 🚫
3. ✅ Status changes to "Inactive"
4. ✅ Icon changes to ✅
5. ✅ Badge color changes to gray
6. Click ✅ again
7. ✅ Status changes back to "Active"
8. ✅ Icon changes to 🚫
9. ✅ Badge color changes to green

### Delete Project
1. Click 🗑️ on any card
2. Confirmation modal appears
3. Click "Delete"
4. ✅ Card disappears from grid

## 🐛 Debug Console Logs

When toggling status, you should see:
```
CLICKED {id: 1, title: "...", status: "Active", ...}
OLD: Active NEW: Inactive
API RESPONSE: {data: {id: 1, status: "INACTIVE", ...}}
BACKEND STATUS: INACTIVE UPDATED STATUS: Inactive
```

## 🎨 UI Features

### Card Layout
- Responsive grid (3 columns on desktop, 1 on mobile)
- Image at top (200px height)
- Title and status badge
- Description (3 lines max)
- Technologies with 🔧 icon
- Date and action buttons at bottom

### Status Badge Colors
- **Active** → Green background (`badge-new`)
- **Inactive** → Gray background (`badge-read`)

### Action Icons
- ✏️ Edit → Opens modal
- 🚫 Deactivate → Changes to Inactive
- ✅ Activate → Changes to Active
- 🗑️ Delete → Shows confirmation

## 📡 API Calls

### Get All Projects
```
GET http://localhost:8080/api/projects
Response: [{id, title, description, status: "ACTIVE", ...}]
```

### Create Project
```
POST http://localhost:8080/api/projects
Body: {title, description, imageUrl, technologies, status: "ACTIVE"}
```

### Update Project
```
PUT http://localhost:8080/api/projects/1
Body: {title, description, imageUrl, technologies, status: "ACTIVE"}
```

### Update Status
```
PATCH http://localhost:8080/api/projects/1/status
Body: {status: "INACTIVE"}
Response: {id: 1, status: "INACTIVE", ...}
```

### Delete Project
```
DELETE http://localhost:8080/api/projects/1
Response: 204 No Content
```

## ⚠️ Common Issues

### Status Not Updating
**Symptom:** Click toggle but icon doesn't change
**Check:**
1. Console logs - Is API called?
2. Network tab - What does backend return?
3. Backend status - Is it UPPERCASE?

**Fix:** Already implemented in code with proper conversion

### Cards Not Displaying
**Symptom:** Empty state shows but projects exist
**Check:**
1. Backend running?
2. JWT token valid?
3. Console errors?

### Image Not Showing
**Symptom:** Broken image icon
**Solution:** Use valid image URL or leave empty

## 🎯 Expected Behavior

✅ Cards display in responsive grid
✅ All buttons have cursor: pointer
✅ Hover effects work smoothly
✅ Status toggle updates instantly
✅ Icons change based on status
✅ Modals close on overlay click
✅ Delete shows confirmation
✅ Empty state when no projects
✅ Mobile responsive layout

## 📱 Responsive Breakpoints

- **Desktop (>768px):** 3 columns
- **Tablet (768px):** 2 columns
- **Mobile (<768px):** 1 column

## 🔐 Security

All endpoints require:
- Valid JWT token
- ADMIN role
- Except GET endpoints (public)
