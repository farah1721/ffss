# Admin Dashboard - Quick Start

## 🚀 Get Started in 3 Steps

### Step 1: Start the Backend
```bash
cd Devlance/devlance-backend
mvn spring-boot:run
```
✅ Backend running on http://localhost:8080

### Step 2: Start the Frontend
```bash
cd Devlance/devlance-frontend
npm start
```
✅ Frontend running on http://localhost:3000

### Step 3: Create Admin User
```bash
cd Devlance/devlance-backend
psql -U postgres -d devlance -f create_admin_quick.sql
```
✅ Admin user created

---

## 🔑 Login Credentials

**URL:** http://localhost:3000/login

```
Username: admin
Password: admin123
```

---

## 📍 Admin Panel Access

After login, navigate to:
```
http://localhost:3000/admin
```

---

## 🎯 Available Admin Pages

| Page | URL | Description |
|------|-----|-------------|
| Dashboard | `/admin` | Overview & stats |
| Users | `/admin/users` | Manage users |
| Projects | `/admin/projects` | Manage projects |
| Blog | `/admin/blog` | Manage blog posts |
| Messages | `/admin/messages` | Contact messages |
| Chat Leads | `/admin/chat-leads` | Chat inquiries |
| **Transactions** | `/admin/transactions` | Payment tracking |
| **Reports** | `/admin/reports` | Analytics & revenue |
| **Logs** | `/admin/logs` | Activity logs |
| **Tickets** | `/admin/tickets` | Support tickets |
| Settings | `/admin/settings` | Platform settings |

---

## 🔒 Security

- All admin routes require JWT token
- Only users with `ADMIN` role can access
- Non-admin users redirected to `/dashboard`
- Unauthenticated users redirected to `/login`

---

## 🛠️ Troubleshooting

### Can't access admin panel?
1. Check if logged in
2. Verify user role is `ADMIN` in database:
   ```sql
   SELECT username, email, role FROM users WHERE email = 'admin@devlance.com';
   ```

### Backend not starting?
1. Check PostgreSQL is running
2. Verify database `devlance` exists
3. Check credentials in `application.properties`

### Frontend not loading?
1. Run `npm install` first
2. Check if port 3000 is available
3. Clear browser cache

---

## 📦 What's Integrated

✅ Uses existing DevLance backend  
✅ Uses existing PostgreSQL database  
✅ Uses existing JWT authentication  
✅ Uses existing React frontend  
✅ Shows real platform data  
✅ Protected admin routes  

---

## 🎉 You're Ready!

The Admin Dashboard is fully integrated with your existing DevLance platform.

**No separate systems. Everything connected.**
