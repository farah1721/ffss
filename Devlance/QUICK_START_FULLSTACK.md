# Quick Start Guide - Full Stack Devlance

## Prerequisites
- Java 17
- Node.js 16+
- PostgreSQL 18
- Maven 3.6+

## 1. Start Backend (Terminal 1)

```bash
cd devlance-backend

# Ensure PostgreSQL is running and database exists
psql -U postgres -c "CREATE DATABASE devlance;"

# Start backend
mvn spring-boot:run
```

Backend runs on: **http://localhost:8080**

## 2. Start Frontend (Terminal 2)

```bash
cd devlance-frontend

# Install dependencies (first time only)
npm install

# Start frontend
npm start
```

Frontend runs on: **http://localhost:3000**

## 3. Test the Application

### Create First User
1. Go to http://localhost:3000/signup
2. Fill in:
   - Username: `admin`
   - Email: `admin@devlance.com`
   - Password: `admin123`
3. Click "Sign Up"

### Make User Admin (Optional)
```bash
psql -U postgres -d devlance
UPDATE users SET role = 'ADMIN' WHERE username = 'admin';
\q
```

### Test Features

#### Search Bar
1. Type in header search: "web"
2. See results from Services
3. Click result to navigate

#### Create Blog Post (Admin)
1. Login as admin
2. Use API directly or create admin panel
```bash
curl -X POST http://localhost:8080/api/blog-posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Getting Started with React",
    "content": "React is a powerful JavaScript library...",
    "author": "Admin"
  }'
```

#### Create Project (Admin)
```bash
curl -X POST http://localhost:8080/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "E-commerce Platform",
    "description": "Full-stack online store",
    "technologies": "React,Node.js,PostgreSQL"
  }'
```

#### Submit Contact Form
1. Go to http://localhost:3000/contact
2. Fill in form
3. Click "Send Message"
4. Check backend logs for submission

## 4. Explore Pages

- **Home**: http://localhost:3000/
- **About**: http://localhost:3000/about
- **Services**: http://localhost:3000/services
- **Portfolio**: http://localhost:3000/portfolio
- **Pricing**: http://localhost:3000/pricing
- **Blog**: http://localhost:3000/blog
- **Contact**: http://localhost:3000/contact
- **Login**: http://localhost:3000/login
- **Dashboard**: http://localhost:3000/dashboard

## 5. API Endpoints

### Public Endpoints
- `GET /api/blog-posts` - Get all blog posts
- `GET /api/projects` - Get all projects
- `POST /api/contact` - Submit contact message
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login

### Admin Endpoints (Requires JWT Token)
- `POST /api/blog-posts` - Create blog post
- `PUT /api/blog-posts/{id}` - Update blog post
- `DELETE /api/blog-posts/{id}` - Delete blog post
- `POST /api/projects` - Create project
- `PUT /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project

## 6. Common Issues

### Backend won't start
- Check PostgreSQL is running: `sudo systemctl status postgresql`
- Verify database exists: `psql -U postgres -l | grep devlance`
- Check port 8080 is free: `lsof -i :8080`

### Frontend won't start
- Check Node.js version: `node -v` (should be 16+)
- Clear cache: `rm -rf node_modules package-lock.json && npm install`
- Check port 3000 is free: `lsof -i :3000`

### CORS errors
- Ensure backend is running
- Check CORS configuration in SecurityConfig.java
- Verify API_BASE_URL in frontend api.ts

### Search not working
- Ensure backend has data (blog posts, projects)
- Check browser console for errors
- Verify API endpoints are accessible

## 7. Development Workflow

### Adding Blog Posts
```bash
# Via API
curl -X POST http://localhost:8080/api/blog-posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d @blog-post.json
```

### Adding Projects
```bash
# Via API
curl -X POST http://localhost:8080/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d @project.json
```

### Viewing Contact Messages (Admin)
```bash
curl http://localhost:8080/api/contact \
  -H "Authorization: Bearer TOKEN"
```

## 8. Production Deployment

### Backend
```bash
cd devlance-backend
mvn clean package
java -jar target/devlance-backend-0.0.1-SNAPSHOT.jar
```

### Frontend
```bash
cd devlance-frontend
npm run build
# Deploy build/ folder to hosting
```

## 9. Environment Variables

### Backend (.env or application.properties)
```properties
spring.datasource.password=YOUR_DB_PASSWORD
jwt.secret=YOUR_SECRET_KEY_256_BITS
```

### Frontend (.env)
```bash
REACT_APP_API_URL=http://localhost:8080/api
```

## 10. Testing Checklist

- [ ] Backend starts successfully
- [ ] Frontend starts successfully
- [ ] Can create account
- [ ] Can login
- [ ] Search bar works
- [ ] Can view blog posts
- [ ] Can view projects
- [ ] Can submit contact form
- [ ] Navigation works
- [ ] Mobile responsive
- [ ] Forms validate
- [ ] Logout works

## Support

### Backend Issues
- Check logs in terminal
- Verify database connection
- Test API with curl/Postman

### Frontend Issues
- Check browser console
- Verify API URL configuration
- Test in different browsers

## Quick Commands

```bash
# Start everything
cd devlance-backend && mvn spring-boot:run &
cd devlance-frontend && npm start

# Stop everything
pkill -f spring-boot
pkill -f react-scripts

# Reset database
psql -U postgres -c "DROP DATABASE devlance;"
psql -U postgres -c "CREATE DATABASE devlance;"

# Clear frontend cache
cd devlance-frontend
rm -rf node_modules build
npm install
```

## Success Indicators

✅ Backend: "Started DevlanceBackendApplication in X seconds"
✅ Frontend: "Compiled successfully!"
✅ Database: Tables created automatically
✅ Search: Returns results when typing
✅ Auth: Can login and see dashboard

---

**Total Setup Time**: ~10 minutes
**Status**: Ready for development! 🚀
