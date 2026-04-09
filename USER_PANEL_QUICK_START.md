# 🚀 USER PANEL - QUICK START GUIDE

## ⚡ 3-STEP SETUP

### Step 1: Start Backend
```bash
cd Devlance/devlance-backend
mvn spring-boot:run
```

### Step 2: Start Frontend
```bash
cd Devlance/devlance-frontend
npm start
```

### Step 3: Access User Panel
```
http://localhost:3000/user/dashboard
```

---

## 🎯 WHAT YOU GET

### Immediate Access To:

✅ **Dashboard** - View your stats and activity  
✅ **My Projects** - See your 2 projects with progress bars  
✅ **Messages** - Chat with admin (mock conversation)  
✅ **Support** - View your 2 support tickets  
✅ **Transactions** - See your payment history  
✅ **Profile** - Edit your user information  

---

## 📊 MOCK DATA OVERVIEW

### Current User
```
Name:  Sarah Johnson
Email: sarah@example.com
```

### Dashboard Stats
```
Total Projects:  5
Active Projects: 2
Messages:        12
```

### Projects
```
1. E-commerce Website (70% complete - Active)
2. Mobile App UI (100% complete - Completed)
```

### Messages
```
Admin: "Hello, how can we help?"
You:   "I need an update on my project"
```

### Support Tickets
```
#101: Payment issue (Open - High Priority)
#102: Login problem (Resolved - Low Priority)
```

### Transactions
```
TX2001: $150 (Completed - Card - Apr 1)
TX2002: $80  (Pending - PayPal - Apr 2)
```

---

## 🎨 NAVIGATION

```
Sidebar Menu:
├── 🏠 Dashboard      → /user/dashboard
├── 💼 My Projects    → /user/projects
├── 💬 Messages       → /user/messages
├── 🎫 Support        → /user/support
├── 💰 Transactions   → /user/transactions
├── 👤 Profile        → /user/profile
└── 🚪 Logout         → /login
```

---

## ✨ INTERACTIVE FEATURES

### Try These Actions:

1. **Request a Project**
   - Go to "My Projects"
   - Click "+ Request Project"
   - Fill in the form
   - Submit

2. **Send a Message**
   - Go to "Messages"
   - Type in the input box
   - Click "Send"

3. **View Ticket Details**
   - Go to "Support"
   - Click "View Details" on any ticket
   - See the chat interface

4. **Edit Profile**
   - Go to "Profile"
   - Click "Edit Profile"
   - Change name/email
   - Click "Save"

---

## 🔍 TESTING CHECKLIST

- [ ] Dashboard loads with stats
- [ ] Projects show progress bars
- [ ] Messages display chat interface
- [ ] Support shows tickets and notifications
- [ ] Transactions table displays
- [ ] Profile shows user info
- [ ] Request Project form works
- [ ] All buttons are clickable
- [ ] No console errors
- [ ] Responsive on mobile

---

## 📱 MOBILE TESTING

1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select mobile device
4. Navigate through pages
5. Sidebar should collapse to icons only

---

## 🎯 KEY URLS

```
Dashboard:     http://localhost:3000/user/dashboard
Projects:      http://localhost:3000/user/projects
Messages:      http://localhost:3000/user/messages
Support:       http://localhost:3000/user/support
Transactions:  http://localhost:3000/user/transactions
Profile:       http://localhost:3000/user/profile
```

---

## 🛠️ TROUBLESHOOTING

### Issue: Page not loading
**Solution:** Ensure both backend and frontend are running

### Issue: Blank page
**Solution:** Check browser console for errors

### Issue: Styles not applied
**Solution:** Clear browser cache (Ctrl+Shift+R)

### Issue: Routes not working
**Solution:** Verify you're using the correct URL path

---

## 📚 DOCUMENTATION

For detailed information, see:
- `USER_PANEL_COMPLETE.md` - Full documentation
- `USER_PANEL_VISUAL.md` - Visual guide

---

## 🎉 SUCCESS!

If you can see the dashboard with stats and navigate between pages, you're all set!

**Status: ✅ READY TO USE**

Enjoy exploring the User Panel! 🚀
