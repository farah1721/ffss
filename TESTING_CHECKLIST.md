# Complete Testing Checklist - Devlance

## Backend API Testing

### Authentication Endpoints

- [ ] **POST /api/auth/signup**
  - Valid signup with username, email, password
  - Duplicate username/email returns error
  - Weak password validation
  - Returns JWT token
  
- [ ] **POST /api/auth/login**
  - Valid credentials return token
  - Invalid credentials return 401
  - Token contains correct user info
  
- [ ] **POST /api/auth/forgot-password**
  - Valid email sends reset token
  - Invalid email returns error
  
- [ ] **POST /api/auth/reset-password**
  - Valid token resets password
  - Expired token returns error

### Blog Posts API

- [ ] **GET /api/blog-posts** (Public)
  - Returns all blog posts
  - Pagination works
  - No authentication required
  
- [ ] **GET /api/blog-posts/{id}** (Public)
  - Returns specific blog post
  - Invalid ID returns 404
  
- [ ] **POST /api/blog-posts** (Admin only)
  - Admin can create blog post
  - User cannot create (403)
  - Validation works (title, content required)
  
- [ ] **PUT /api/blog-posts/{id}** (Admin only)
  - Admin can update blog post
  - User cannot update (403)
  
- [ ] **DELETE /api/blog-posts/{id}** (Admin only)
  - Admin can delete blog post
  - User cannot delete (403)

### Projects API

- [ ] **GET /api/projects** (Public)
  - Returns all projects
  - No authentication required
  
- [ ] **GET /api/projects/{id}** (Public)
  - Returns specific project
  - Invalid ID returns 404
  
- [ ] **POST /api/projects** (Admin only)
  - Admin can create project
  - User cannot create (403)
  - Validation works
  
- [ ] **PUT /api/projects/{id}** (Admin only)
  - Admin can update project
  - User cannot update (403)
  
- [ ] **DELETE /api/projects/{id}** (Admin only)
  - Admin can delete project
  - User cannot delete (403)

### Contact Messages API

- [ ] **POST /api/contact** (Public)
  - Anyone can submit contact message
  - Email validation works
  - Required fields validated
  
- [ ] **GET /api/contact** (Admin only)
  - Admin can view all messages
  - User cannot view (403)
  
- [ ] **GET /api/contact/{id}** (Admin only)
  - Admin can view specific message
  
- [ ] **PUT /api/contact/{id}** (Admin only)
  - Admin can update message status
  
- [ ] **DELETE /api/contact/{id}** (Admin only)
  - Admin can delete message

### Chat Leads API

- [ ] **POST /api/chat-leads** (Public)
  - Anyone can submit chat lead
  - Email validation works
  - Required fields validated
  
- [ ] **GET /api/chat-leads** (Admin only)
  - Admin can view all leads
  - User cannot view (403)
  
- [ ] **GET /api/chat-leads/{id}** (Admin only)
  - Admin can view specific lead
  
- [ ] **PUT /api/chat-leads/{id}** (Admin only)
  - Admin can update lead status
  
- [ ] **DELETE /api/chat-leads/{id}** (Admin only)
  - Admin can delete lead

### Users API (Admin Only)

- [ ] **GET /api/admin/users**
  - Admin can view all users
  - User cannot view (403)
  
- [ ] **GET /api/admin/users/{id}**
  - Admin can view specific user
  
- [ ] **DELETE /api/admin/users/{id}**
  - Admin can delete user
  - Cannot delete self

---

## Frontend Testing

### Public Pages

- [ ] **Home Page (/)**
  - Hero section loads
  - Services preview displays
  - Featured projects load from API
  - Tech stack displays
  - Testimonials show
  - CTA buttons work
  - SEO meta tags present
  
- [ ] **About Page (/about)**
  - Content loads
  - Team section displays
  - Animations work
  
- [ ] **Services Page (/services)**
  - All services display
  - Service cards clickable
  - CTA buttons work
  
- [ ] **Portfolio Page (/portfolio)**
  - Projects load from API
  - Filter/search works
  - Project cards display correctly
  - Click navigates to details
  
- [ ] **Pricing Page (/pricing)**
  - All pricing tiers display
  - Feature comparison works
  - CTA buttons functional
  
- [ ] **Blog Page (/blog)**
  - Blog posts load from API
  - Pagination works
  - Search/filter functional
  - Click navigates to post
  
- [ ] **Blog Post Page (/blog/:id)**
  - Individual post loads
  - Content displays correctly
  - Related posts show
  - Back button works
  
- [ ] **Contact Page (/contact)**
  - Form displays
  - Validation works
  - Submission successful
  - Success message shows
  - Form resets after submit
  
- [ ] **FAQ Page (/faq)**
  - Questions display
  - Accordion works
  - Search functional
  
- [ ] **Privacy Policy (/privacy)**
  - Content loads
  - Links work
  
- [ ] **Terms of Service (/terms)**
  - Content loads
  - Links work

### Authentication Pages

- [ ] **Login Page (/login)**
  - Form displays
  - Validation works
  - Successful login redirects
  - Error messages show
  - Token stored in localStorage
  - Admin redirects to /admin
  - User redirects to /dashboard
  
- [ ] **Sign Up Page (/signup)**
  - Form displays
  - Validation works (email, password strength)
  - Password confirmation works
  - Successful signup redirects
  - Error messages show
  - Token stored in localStorage

### User Dashboard

- [ ] **Dashboard Page (/dashboard)**
  - User info displays
  - Protected route works
  - Logout button functional
  - Navigation works

### Admin Dashboard

- [ ] **Admin Dashboard (/admin)**
  - Analytics cards show correct counts
  - Recent activity displays
  - Charts/graphs work
  - Protected route (admin only)
  
- [ ] **Admin Users (/admin/users)**
  - Users table loads
  - Search/filter works
  - Delete user functional
  - Confirmation dialog shows
  
- [ ] **Admin Projects (/admin/projects)**
  - Projects table loads
  - Add project modal works
  - Edit project modal works
  - Delete project functional
  - Form validation works
  - Image upload works
  
- [ ] **Admin Blog (/admin/blog)**
  - Blog posts table loads
  - Add post modal works
  - Edit post modal works
  - Delete post functional
  - Rich text editor works
  - Image upload works
  
- [ ] **Admin Messages (/admin/messages)**
  - Messages table loads
  - View message details
  - Mark as read works
  - Delete message functional
  - Filter by status works
  
- [ ] **Admin Chat Leads (/admin/chat-leads)**
  - Leads table loads
  - View lead details
  - Update status works (NEW/CONTACTED/QUALIFIED/CLOSED)
  - Delete lead functional
  - Filter by status works
  
- [ ] **Admin Settings (/admin/settings)**
  - Settings page loads
  - Forms work (placeholder)

### Components

- [ ] **Header Component**
  - Logo links to home
  - Navigation links work
  - Search bar functional
  - Search results display
  - Search results clickable
  - Login/Signup buttons show when logged out
  - Dashboard/Logout buttons show when logged in
  - Mobile menu works
  - Responsive design
  
- [ ] **Footer Component**
  - All links work
  - Social media links functional
  - Newsletter form works
  - Responsive design
  
- [ ] **Hero Component**
  - Animations work
  - CTA buttons functional
  - Responsive design
  
- [ ] **Chat Assistant Component**
  - Floating button displays
  - Pulse animation works
  - Click opens chat window
  - Conversation flow works
  - Service selection functional
  - Info collection works
  - Email validation works
  - Pricing recommendations accurate
  - Lead submission successful
  - Reset button works
  - Close button works
  - Mobile responsive (full screen)

### SEO & Performance

- [ ] **Meta Tags**
  - Title tags present on all pages
  - Description meta tags present
  - Keywords meta tags present
  - Open Graph tags present
  - Twitter Card tags present
  
- [ ] **Performance**
  - Lazy loading works
  - Images optimized
  - Bundle size acceptable (<200KB gzipped)
  - Initial load time <3s
  - Lighthouse score >90
  
- [ ] **Accessibility**
  - Alt text on images
  - ARIA labels present
  - Keyboard navigation works
  - Color contrast sufficient
  - Screen reader compatible

### Cross-Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

### Responsive Testing

- [ ] Desktop (1920x1080)
- [ ] Laptop (1366x768)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)
- [ ] Mobile (414x896)

---

## Integration Testing

### Frontend-Backend Integration

- [ ] **Authentication Flow**
  - Signup → Login → Dashboard
  - Token refresh works
  - Logout clears token
  - Protected routes redirect
  
- [ ] **Blog Posts Flow**
  - Public can view posts
  - Admin can create/edit/delete
  - Changes reflect immediately
  
- [ ] **Projects Flow**
  - Public can view projects
  - Admin can create/edit/delete
  - Changes reflect immediately
  
- [ ] **Contact Form Flow**
  - User submits message
  - Admin sees message
  - Admin can mark as read
  - Admin can delete
  
- [ ] **Chat Assistant Flow**
  - User chats with assistant
  - Lead submitted to backend
  - Admin sees lead in dashboard
  - Admin can update status

### Error Handling

- [ ] Network errors show user-friendly messages
- [ ] 401 errors redirect to login
- [ ] 403 errors show access denied
- [ ] 404 errors show not found page
- [ ] 500 errors show server error message
- [ ] Form validation errors display correctly
- [ ] API errors display in UI

---

## Security Testing

- [ ] **Authentication**
  - JWT tokens expire correctly
  - Invalid tokens rejected
  - Password hashing works (BCrypt)
  - SQL injection prevented
  - XSS attacks prevented
  
- [ ] **Authorization**
  - Admin routes protected
  - User routes protected
  - Role-based access works
  - Cannot access other users' data
  
- [ ] **CORS**
  - Allowed origins configured
  - Preflight requests work
  - Credentials included
  
- [ ] **Input Validation**
  - Backend validates all inputs
  - Frontend validates all inputs
  - SQL injection prevented
  - XSS prevented
  - CSRF protection enabled

---

## Database Testing

- [ ] **Schema**
  - All tables created
  - Relationships correct
  - Indexes present
  - Constraints work
  
- [ ] **Data Integrity**
  - Foreign keys enforced
  - Unique constraints work
  - Not null constraints work
  - Default values set
  
- [ ] **Queries**
  - All queries optimized
  - No N+1 queries
  - Pagination works
  - Sorting works

---

## Load Testing (Optional)

- [ ] Backend handles 100 concurrent users
- [ ] Database handles expected load
- [ ] Response times <500ms
- [ ] No memory leaks
- [ ] Connection pooling works

---

## Deployment Testing

- [ ] **Backend**
  - Application starts successfully
  - Health check endpoint works
  - Logs are accessible
  - Environment variables loaded
  - Database connection works
  
- [ ] **Frontend**
  - Build completes successfully
  - Static files served correctly
  - API calls work with production URL
  - HTTPS works
  - CDN caching works
  
- [ ] **Database**
  - RDS accessible from EC2
  - Backups configured
  - Encryption enabled
  - Connection pooling works

---

## Post-Deployment Checklist

- [ ] All endpoints accessible
- [ ] SSL certificate valid
- [ ] DNS records correct
- [ ] Monitoring configured
- [ ] Alerts configured
- [ ] Backup strategy in place
- [ ] Documentation updated
- [ ] Admin user created
- [ ] Test data removed
- [ ] Production secrets configured

---

## Test Results Summary

**Backend Tests**: 11/11 passing ✅
**Frontend Build**: Success ✅
**Bundle Size**: 101.37 kB (gzipped) ✅
**CSS Size**: 5.53 kB (gzipped) ✅

**Status**: Ready for deployment 🚀
