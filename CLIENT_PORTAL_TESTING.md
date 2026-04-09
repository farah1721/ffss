# Client Portal - Testing Checklist

## 🧪 Complete Testing Guide

Use this checklist to verify all Client Portal features are working correctly.

---

## ✅ Pre-Testing Setup

- [ ] Backend is running (`mvn spring-boot:run`)
- [ ] Frontend is running (`npm start`)
- [ ] Database is accessible
- [ ] You have a CLIENT role user account
- [ ] You are logged in as CLIENT

---

## 1️⃣ Dashboard Testing

### Navigate to Dashboard
- [ ] Go to `http://localhost:3000/client/dashboard`
- [ ] Page loads without errors
- [ ] Layout renders correctly

### Stats Cards
- [ ] "Total Projects" card displays
- [ ] "Active Projects" card displays
- [ ] "Completed Projects" card displays
- [ ] "Total Spent" card displays with $ symbol
- [ ] Numbers are accurate (match your data)
- [ ] Cards have hover effects

### Recent Projects Table
- [ ] Table displays if you have projects
- [ ] Shows: Project, Developer, Status, Progress, Budget, Actions
- [ ] Status badges have correct colors
- [ ] Progress bars display correctly
- [ ] "View" button is clickable
- [ ] "View All" button navigates to My Projects

### Empty State
- [ ] If no projects, shows "You have no projects yet"
- [ ] "Create Your First Project" button displays
- [ ] Button navigates to Post Project page

---

## 2️⃣ My Projects Testing

### Navigate to My Projects
- [ ] Click "My Projects" in sidebar
- [ ] URL changes to `/client/projects`
- [ ] Page loads correctly

### Page Header
- [ ] Title "My Projects" displays
- [ ] Subtitle displays
- [ ] "+ Post New Project" button visible
- [ ] Button navigates to create form

### Projects Grid
- [ ] Projects display in grid layout
- [ ] Only YOUR projects show (filtered by clientId)
- [ ] Each card shows:
  - [ ] Project title
  - [ ] Status badge (correct color)
  - [ ] Description (truncated if long)
  - [ ] Technology tags
  - [ ] Budget with $ symbol
  - [ ] Developer assignment status
  - [ ] Progress bar (if exists)
  - [ ] "View Details" button

### Card Interactions
- [ ] Cards have hover effect (lift up)
- [ ] "View Details" navigates to project details
- [ ] Status colors are correct:
  - PENDING = Yellow
  - ONGOING = Blue
  - COMPLETED = Green

### Empty State
- [ ] If no projects, shows empty state
- [ ] "Post Your First Project" button displays
- [ ] Button works

---

## 3️⃣ Post Project Testing

### Navigate to Post Project
- [ ] Click "+ Post New Project" button
- [ ] URL changes to `/client/projects/create`
- [ ] Form displays correctly

### Form Fields
- [ ] Title input field displays
- [ ] Description textarea displays
- [ ] Budget input field displays
- [ ] Technologies input field displays
- [ ] Deadline date picker displays
- [ ] Image URL input field displays
- [ ] All fields are empty initially

### Form Validation
- [ ] Try submitting empty form → Shows validation errors
- [ ] Required fields marked with *
- [ ] Budget only accepts numbers
- [ ] Date picker works correctly

### Form Submission
- [ ] Fill in all required fields:
  - Title: "Test E-commerce Website"
  - Description: "Need a full e-commerce platform"
  - Budget: 5000
  - Technologies: "React, Node.js, MongoDB"
- [ ] Click "Post Project"
- [ ] Loading state shows ("Posting...")
- [ ] Success message appears
- [ ] Redirects to My Projects
- [ ] New project appears in list

### Cancel Button
- [ ] Click "Cancel"
- [ ] Navigates back to My Projects
- [ ] No project created

---

## 4️⃣ Project Details Testing

### Navigate to Project Details
- [ ] Click "View Details" on a project
- [ ] URL changes to `/client/projects/:id`
- [ ] Page loads correctly

### Project Info Card
- [ ] Project title displays
- [ ] Status badge shows
- [ ] Budget displays prominently
- [ ] Full description shows
- [ ] Technology tags display
- [ ] "Back to Projects" button works

### Assigned Developer Section
- [ ] If developer assigned, shows developer info
- [ ] Developer avatar displays
- [ ] Developer name/ID shows
- [ ] "Open Chat" button displays
- [ ] Button navigates to messages

### Progress Section
- [ ] Progress bar displays
- [ ] Percentage shows correctly
- [ ] Bar fills according to percentage

### Applications Section
- [ ] "Applications (X)" header shows count
- [ ] If no applications: "No developers have applied yet"
- [ ] If applications exist, list displays

### Application Cards
For each application:
- [ ] Developer avatar displays
- [ ] Developer name shows
- [ ] Application status badge displays
- [ ] Bid amount shows with $ symbol
- [ ] Delivery time shows (X days)
- [ ] Application date displays
- [ ] Cover letter text shows

### Application Actions (PENDING status)
- [ ] "Reject" button displays
- [ ] "Accept & Assign" button displays
- [ ] Click "Reject":
  - [ ] Confirmation or immediate action
  - [ ] Application status changes to REJECTED
  - [ ] Card becomes grayed out
- [ ] Click "Accept & Assign":
  - [ ] Success message appears
  - [ ] Developer gets assigned to project
  - [ ] Project status changes to ONGOING
  - [ ] Application status changes to ACCEPTED
  - [ ] Page refreshes with updated info

### Application Actions (ACCEPTED/REJECTED status)
- [ ] No action buttons show
- [ ] Status badge displays correctly
- [ ] Card styling reflects status

---

## 5️⃣ Find Developers Testing

### Navigate to Find Developers
- [ ] Click "Find Developers" in sidebar
- [ ] URL changes to `/client/developers`
- [ ] Page loads correctly

### Search Functionality
- [ ] Search bar displays
- [ ] Type in search box
- [ ] Results filter in real-time
- [ ] Search works for:
  - [ ] Developer name
  - [ ] Username
  - [ ] Skills

### Developers Grid
- [ ] Developers display in grid
- [ ] Only DEVELOPER role users show
- [ ] Each card shows:
  - [ ] Avatar with initial
  - [ ] Name
  - [ ] Email
  - [ ] Skills tags (up to 3)
  - [ ] Bio preview (if exists)
  - [ ] "View Profile" button
  - [ ] "Message" button

### Card Interactions
- [ ] Cards have hover effect
- [ ] "View Profile" button works
- [ ] "Message" navigates to messages page

### Empty State
- [ ] If no developers found, shows empty state
- [ ] Message displays correctly

---

## 6️⃣ Messages Testing

### Navigate to Messages
- [ ] Click "Messages" in sidebar
- [ ] URL changes to `/client/messages`
- [ ] Page loads correctly

### Conversations Panel (Left)
- [ ] Conversations list displays
- [ ] Shows count badge
- [ ] Each conversation shows:
  - [ ] Developer avatar
  - [ ] Developer name
  - [ ] Project title
  - [ ] Last message preview
  - [ ] Timestamp
  - [ ] Unread badge (if unread)

### Conversation Selection
- [ ] Click on a conversation
- [ ] Conversation becomes highlighted
- [ ] Chat panel updates

### Chat Panel (Right)
- [ ] Chat header shows:
  - [ ] Developer avatar
  - [ ] Developer name
  - [ ] Project title
- [ ] Messages display in chronological order
- [ ] Your messages align right
- [ ] Developer messages align left
- [ ] Timestamps show on messages
- [ ] Auto-scrolls to latest message

### Sending Messages
- [ ] Input field displays at bottom
- [ ] Type a message
- [ ] Click send button (📤)
- [ ] Message appears in chat
- [ ] Input clears
- [ ] Press Enter to send works
- [ ] Can't send empty messages

### Empty States
- [ ] If no conversations: "No conversations yet"
- [ ] If no messages in chat: "Start the conversation"

---

## 7️⃣ Payments Testing

### Navigate to Payments
- [ ] Click "Payments" in sidebar
- [ ] URL changes to `/client/payments`
- [ ] Page loads correctly

### Stats Cards
- [ ] "Total Spent" card displays
- [ ] "Pending Payments" card displays
- [ ] Amounts show with $ symbol
- [ ] Numbers are formatted correctly

### Transactions Table
- [ ] Table displays
- [ ] Columns: Project, Developer, Amount, Status, Date
- [ ] Each row shows:
  - [ ] Project title
  - [ ] Developer name
  - [ ] Amount with $ symbol
  - [ ] Status badge (PAID/PENDING)
  - [ ] Formatted date

### Status Colors
- [ ] PAID = Green background
- [ ] PENDING = Yellow background

### Table Interactions
- [ ] Rows have hover effect
- [ ] Table is scrollable if many transactions

---

## 8️⃣ Profile Testing

### Navigate to Profile
- [ ] Click "Profile" in sidebar
- [ ] URL changes to `/client/profile`
- [ ] Page loads correctly
- [ ] Profile form displays
- [ ] User information pre-filled
- [ ] Can edit and save changes

---

## 9️⃣ Navigation Testing

### Sidebar Navigation
- [ ] All menu items display
- [ ] Active page is highlighted
- [ ] Icons display correctly
- [ ] Clicking items navigates correctly
- [ ] User info shows at bottom

### Sidebar Responsiveness
- [ ] Desktop: Sidebar always visible
- [ ] Tablet: Sidebar collapsible
- [ ] Mobile: Hamburger menu

### Navbar
- [ ] Toggle button works
- [ ] User menu displays
- [ ] Logout works

---

## 🔟 Responsive Design Testing

### Desktop (> 1024px)
- [ ] Full sidebar visible
- [ ] Grid shows 3 columns
- [ ] Tables show all columns
- [ ] Layout looks professional

### Tablet (768px - 1024px)
- [ ] Sidebar collapses
- [ ] Grid shows 2 columns
- [ ] Tables are scrollable
- [ ] Touch interactions work

### Mobile (< 768px)
- [ ] Hamburger menu works
- [ ] Grid shows 1 column
- [ ] Cards stack vertically
- [ ] Forms are full width
- [ ] Buttons are full width

---

## 1️⃣1️⃣ Integration Testing

### Client → Developer Workflow
- [ ] Client posts project
- [ ] Developer sees project in Browse
- [ ] Developer applies
- [ ] Client sees application
- [ ] Client accepts application
- [ ] Developer gets assigned
- [ ] Project status changes to ONGOING
- [ ] Chat becomes available
- [ ] Both can send messages
- [ ] Developer updates progress
- [ ] Client sees progress update
- [ ] Project completes
- [ ] Payment records

### Data Consistency
- [ ] Projects filtered by clientId
- [ ] Only client's projects show
- [ ] Applications match projects
- [ ] Messages linked to projects
- [ ] Stats match actual data

---

## 1️⃣2️⃣ Error Handling Testing

### Network Errors
- [ ] Stop backend
- [ ] Try loading pages
- [ ] Error messages display
- [ ] No crashes

### Invalid Data
- [ ] Try accessing non-existent project ID
- [ ] Handles gracefully
- [ ] Shows error message

### Authentication
- [ ] Logout
- [ ] Try accessing client pages
- [ ] Redirects to login

---

## 1️⃣3️⃣ Performance Testing

### Loading States
- [ ] Dashboard shows loading spinner
- [ ] Projects page shows loading
- [ ] Messages show loading
- [ ] No blank screens

### Data Fetching
- [ ] Pages load quickly
- [ ] No unnecessary API calls
- [ ] Data caches appropriately

---

## ✅ Final Checklist

- [ ] All pages load without errors
- [ ] All features work as expected
- [ ] UI is professional and consistent
- [ ] Responsive on all devices
- [ ] Real data displays correctly
- [ ] No console errors
- [ ] No breaking changes to other features
- [ ] Developer portal still works
- [ ] Admin panel still works

---

## 🎉 Testing Complete!

If all items are checked, the Client Portal is **PRODUCTION READY**! 🚀

---

## 📝 Bug Report Template

If you find issues, report them using this format:

```
**Page:** [e.g., Client Dashboard]
**Issue:** [Brief description]
**Steps to Reproduce:**
1. Go to...
2. Click on...
3. See error...

**Expected:** [What should happen]
**Actual:** [What actually happens]
**Browser:** [Chrome/Firefox/Safari]
**Screenshot:** [If applicable]
```
