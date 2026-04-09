# Devlance - Quick Reference Card

## 🚀 Start Application

```bash
# Terminal 1 - Backend
cd devlance-backend && mvn spring-boot:run

# Terminal 2 - Frontend  
cd devlance-frontend && npm start
```

## 🌐 URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **Admin Dashboard**: http://localhost:3000/admin

## 👤 Create Admin User

```bash
# 1. Sign up at /signup
Username: admin
Email: admin@devlance.com
Password: admin123

# 2. Make admin in database
psql -U postgres -d devlance
UPDATE users SET role = 'ADMIN' WHERE username = 'admin';
\q

# 3. Login and access /admin
```

## 📊 Admin Dashboard Features

| Section | URL | Actions |
|---------|-----|---------|
| Dashboard | /admin | View analytics & activity |
| Users | /admin/users | View, Delete |
| Projects | /admin/projects | Add, Edit, Delete |
| Blog | /admin/blog | Create, Edit, Delete |
| Messages | /admin/messages | View, Delete |
| Chat Leads | /admin/chat-leads | View, Update Status, Delete |
| Settings | /admin/settings | Configure |

## 🔍 Search Bar

Type in header search (min 3 chars):
- Searches: Services, Blog Posts, Projects
- Real-time results
- Click to navigate

## 📝 Quick Actions

### Add Blog Post
```
Admin → Blog → ➕ Add Blog Post
Fill: Title, Content, Author, Image URL, Tags
Click: Create
```

### Add Project
```
Admin → Projects → ➕ Add Project
Fill: Title, Description, Image URL, Project URL, Technologies
Click: Create
```

### View Messages
```
Admin → Messages → Click 👁️ on any message
View details, automatically marked as read
```

### Manage Chat Leads
```
Admin → Chat Leads → Click 👁️ on any lead
Update status: NEW → CONTACTED → QUALIFIED → CLOSED
```

## 🎨 Color Codes

```css
Primary Red:     #DC143C
Primary Crimson: #8B0000
Accent Pink:     #FFB6C1
Dark BG:         #0A0A0A
Dark Card:       #1A1A1A
```

## 🔐 API Endpoints

### Public
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/blog-posts
- GET /api/projects
- POST /api/contact

### Admin (Requires JWT Token)
- POST /api/blog-posts
- PUT /api/blog-posts/{id}
- DELETE /api/blog-posts/{id}
- POST /api/projects
- PUT /api/projects/{id}
- DELETE /api/projects/{id}
- GET /api/admin/users
- DELETE /api/admin/users/{id}

## 📱 Pages

### Public (13)
- / - Home
- /about - About Us
- /services - Services
- /portfolio - Portfolio
- /pricing - Pricing
- /blog - Blog
- /blog/:id - Blog Post
- /contact - Contact
- /login - Login
- /signup - Sign Up
- /faq - FAQ
- /privacy - Privacy Policy
- /terms - Terms & Conditions

### Admin (7)
- /admin - Dashboard
- /admin/users - Users
- /admin/projects - Projects
- /admin/blog - Blog
- /admin/messages - Messages
- /admin/chat-leads - Chat Leads
- /admin/settings - Settings

## 🛠️ Common Commands

```bash
# Backend
mvn clean install          # Build
mvn spring-boot:run       # Run
mvn test                  # Test

# Frontend
npm install               # Install deps
npm start                 # Dev server
npm run build            # Production build
npm test                 # Run tests

# Database
psql -U postgres -d devlance              # Connect
SELECT * FROM users;                      # View users
UPDATE users SET role = 'ADMIN' WHERE id = 1;  # Make admin
```

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check PostgreSQL
sudo systemctl status postgresql

# Check port 8080
lsof -i :8080

# Verify database
psql -U postgres -l | grep devlance
```

### Frontend won't start
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install

# Check port 3000
lsof -i :3000
```

### CORS errors
- Ensure backend is running
- Check SecurityConfig.java CORS settings
- Verify API_BASE_URL in api.ts

### Can't login to admin
- Verify user role is 'ADMIN' in database
- Check JWT token in localStorage
- Clear browser cache and try again

## 📊 Statistics

- **Backend**: 33 Java files, 11 tests passing
- **Frontend**: 50+ TypeScript files, 99 kB build
- **Total**: 80+ files, 8000+ lines of code
- **Features**: 50+ implemented
- **Pages**: 20 (13 public + 7 admin)
- **API Endpoints**: 20+

## ✅ Status

- ✅ Backend: Running on port 8080
- ✅ Frontend: Build successful
- ✅ Admin Dashboard: Fully functional
- ✅ All tests: Passing
- ✅ Production: Ready

## 🎯 Quick Test

1. ✅ Backend starts: `mvn spring-boot:run`
2. ✅ Frontend starts: `npm start`
3. ✅ Sign up works: /signup
4. ✅ Login works: /login
5. ✅ Search works: Type in header
6. ✅ Admin access: /admin (as admin)
7. ✅ Create blog: Admin → Blog → Add
8. ✅ Add project: Admin → Projects → Add

## 📞 Support

- Backend docs: devlance-backend/README.md
- Frontend docs: devlance-frontend/README.md
- Admin docs: ADMIN_DASHBOARD_COMPLETE.md
- Full guide: COMPLETE_PROJECT_SUMMARY.md

---

**Everything is ready! Start both servers and access http://localhost:3000** 🚀
