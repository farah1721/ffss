# Application System - Quick Start Guide

## ⚡ 3-Step Setup

### Step 1: Database Setup (30 seconds)

```bash
cd Devlance/devlance-backend
psql -U postgres -d devlance -f create_applications_table.sql
```

### Step 2: Start Backend (1 minute)

```bash
cd Devlance/devlance-backend
mvn spring-boot:run
```

Wait for: `Started DevlanceBackendApplication`

### Step 3: Start Frontend (1 minute)

```bash
cd Devlance/devlance-frontend
npm start
```

Browser opens at: `http://localhost:3000`

---

## 🧪 Test the System (5 minutes)

### Test as Developer

1. **Login as Developer**
   - Go to: `http://localhost:3000/login`
   - Create account or login
   - Select role: DEVELOPER

2. **Browse Projects**
   - Navigate to: `/developer/browse`
   - You'll see available projects

3. **Apply to Project**
   - Click "Apply Now" on any project
   - Fill the form:
     - Cover Letter: "I have experience in..."
     - Bid Amount: 2500
     - Delivery Time: 14
   - Click "Submit Proposal"
   - ✅ Success message appears

4. **View Applications**
   - Navigate to: `/developer/applications`
   - See your application with PENDING status (yellow badge)

### Test as Client

1. **Login as Client**
   - Logout from developer account
   - Login with different account
   - Select role: CLIENT

2. **View Projects**
   - Navigate to: `/client/projects`
   - See your projects

3. **Review Applications**
   - Click "View Applications" on a project
   - See developer proposals

4. **Accept/Reject**
   - Click "Accept" on an application
   - ✅ Status changes to ACCEPTED (green badge)
   - Or click "Reject" for REJECTED (red badge)

5. **Verify Update**
   - Logout and login as developer
   - Go to `/developer/applications`
   - ✅ Status updated!

---

## 🎯 Quick URLs

| Role | Page | URL |
|------|------|-----|
| Developer | Browse Projects | `/developer/browse` |
| Developer | My Applications | `/developer/applications` |
| Client | My Projects | `/client/projects` |
| Admin | All Users | `/admin/users` |

---

## 🔑 Test Accounts

### Create Developer Account
```
Username: dev_test
Email: dev@test.com
Password: test123
Role: DEVELOPER
```

### Create Client Account
```
Username: client_test
Email: client@test.com
Password: test123
Role: CLIENT
```

---

## ✅ Success Indicators

You'll know it's working when:

1. ✅ Apply modal opens when clicking "Apply Now"
2. ✅ Form validation shows errors for empty fields
3. ✅ Success message after submitting application
4. ✅ Application appears in `/developer/applications`
5. ✅ Client can see application in their project
6. ✅ Accept/Reject buttons work
7. ✅ Status updates in real-time
8. ✅ Cannot apply twice to same project

---

## 🚨 Troubleshooting

### Backend won't start
```bash
# Check if port 8080 is free
netstat -ano | findstr :8080

# Kill process if needed
taskkill /PID <process_id> /F
```

### Frontend won't start
```bash
# Check if port 3000 is free
netstat -ano | findstr :3000

# Install dependencies if needed
npm install
```

### Database error
```bash
# Check if PostgreSQL is running
psql -U postgres -d devlance -c "SELECT 1"

# Verify table exists
psql -U postgres -d devlance -c "\dt applications"
```

### JWT token error
- Clear browser localStorage
- Login again
- Check token in browser DevTools > Application > Local Storage

---

## 📊 What to Expect

### Developer View
```
My Applications
├── E-commerce Website [PENDING]
│   Bid: $2500 | Delivery: 14 days
│   Applied: Today
│
└── Mobile App [ACCEPTED]
    Bid: $5000 | Delivery: 30 days
    Applied: 2 days ago
```

### Client View
```
E-commerce Website
└── Applications (3)
    ├── John Doe [PENDING] → [Accept] [Reject]
    ├── Jane Smith [PENDING] → [Accept] [Reject]
    └── Mike Johnson [REJECTED]
```

---

## 🎨 UI Features to Notice

1. **Apply Modal**
   - Centered on screen
   - Clean form layout
   - Real-time validation
   - Loading state on submit

2. **Status Badges**
   - PENDING: Yellow
   - ACCEPTED: Green
   - REJECTED: Red

3. **Responsive Design**
   - Desktop: 3 columns
   - Tablet: 2 columns
   - Mobile: 1 column

4. **Interactive Elements**
   - Hover effects on cards
   - Button animations
   - Smooth transitions

---

## 📝 Quick Test Script

Copy and paste this checklist:

```
□ Database table created
□ Backend running on :8080
□ Frontend running on :3000
□ Created developer account
□ Created client account
□ Browsed projects as developer
□ Applied to a project
□ Saw success message
□ Viewed application in My Applications
□ Logged in as client
□ Viewed project applications
□ Accepted an application
□ Verified status change
□ Tried to apply twice (should fail)
□ Checked error handling
```

---

## 🎯 Next Steps

After testing:

1. ✅ Review the code structure
2. ✅ Check API endpoints in Postman
3. ✅ Test edge cases
4. ✅ Customize UI if needed
5. ✅ Add more features (optional)

---

## 📚 Documentation

- **Full Guide:** `APPLICATION_SYSTEM.md`
- **Summary:** `APPLICATION_SYSTEM_SUMMARY.md`
- **Visual Guide:** `APPLICATION_SYSTEM_VISUAL.md`
- **This Guide:** `APPLICATION_QUICK_START.md`

---

**Ready to Test!** 🚀

Total setup time: ~2 minutes  
Total test time: ~5 minutes  
Total: **7 minutes to fully working system**
