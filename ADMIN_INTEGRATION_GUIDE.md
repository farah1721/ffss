# Admin Dashboard Integration Guide

## Overview
This guide shows how the Admin Dashboard is integrated into the existing DevLance platform.

## ✅ What Was Extended (Not Created New)

### Backend Integration
- **Existing Controllers Extended**: All admin controllers use existing entities
- **Database**: Uses same PostgreSQL database (devlance)
- **Authentication**: Uses existing JWT system
- **Security**: Uses existing SecurityConfig with @PreAuthorize

### Frontend Integration
- **Existing React App Extended**: Added admin routes to existing App.tsx
- **Existing Services**: Extended api.ts with admin endpoints
- **Existing Auth**: Uses localStorage token and user data
- **Existing Styles**: Uses Admin.css already present

## 🔐 Route Protection

### AdminRoute Component
Location: `src/components/Admin/AdminRoute.tsx`

```typescript
// Checks JWT token and ADMIN role
// Redirects to /login if no token
// Redirects to /dashboard if not ADMIN
```

### Usage in App.tsx
All admin routes wrapped with `<AdminRoute>`:
```typescript
<Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
```

## 📊 Admin Pages Created

### 1. Dashboard (Already Existed)
- Path: `/admin`
- Shows: Users, Projects, Blogs, Messages, Chat Leads stats
- Uses: Existing entities

### 2. Users Management (Already Existed)
- Path: `/admin/users`
- Entity: User (extended with CLIENT, DEVELOPER roles)
- API: `/api/admin/users`

### 3. Projects Management (Already Existed)
- Path: `/admin/projects`
- Entity: Project (existing)
- API: `/api/projects`

### 4. Blog Management (Already Existed)
- Path: `/admin/blog`
- Entity: BlogPost (existing)
- API: `/api/blog-posts`

### 5. Messages (Already Existed)
- Path: `/admin/messages`
- Entity: ContactMessage (existing)
- API: `/api/contact`

### 6. Chat Leads (Already Existed)
- Path: `/admin/chat-leads`
- Entity: ChatLead (existing)
- API: `/api/chat-leads`

### 7. Transactions (NEW)
- Path: `/admin/transactions`
- Entity: Transaction (existing)
- API: `/api/admin/transactions`
- Shows: Payment ID, Project ID, Amount, Commission, Status

### 8. Reports (NEW)
- Path: `/admin/reports`
- Shows: Revenue, Commission, Active/Completed Projects, User Growth
- Uses: Aggregated data from existing entities

### 9. Activity Logs (NEW)
- Path: `/admin/logs`
- Entity: ActivityLog (existing)
- API: `/api/admin/activity-logs`
- Shows: User actions, IP addresses, timestamps

### 10. Support Tickets (NEW)
- Path: `/admin/tickets`
- Entity: SupportTicket (existing)
- API: `/api/admin/support-tickets`
- Shows: Subject, User Email, Priority, Status

### 11. Settings (Already Existed)
- Path: `/admin/settings`
- Entity: PlatformSettings (existing)
- API: `/api/admin/settings`

## 🔌 Backend API Endpoints

All endpoints use `@PreAuthorize("hasRole('ADMIN')")`:

```java
// Users
GET    /api/admin/users
GET    /api/admin/users/{id}
PUT    /api/admin/users/{id}/role
DELETE /api/admin/users/{id}

// Dashboard
GET    /api/admin/dashboard/stats

// Transactions
GET    /api/admin/transactions
GET    /api/admin/transactions/{id}
POST   /api/admin/transactions
PUT    /api/admin/transactions/{id}
DELETE /api/admin/transactions/{id}

// Activity Logs
GET    /api/admin/activity-logs
GET    /api/admin/activity-logs/search

// Support Tickets
GET    /api/admin/support-tickets
GET    /api/admin/support-tickets/{id}
POST   /api/admin/support-tickets
PUT    /api/admin/support-tickets/{id}
DELETE /api/admin/support-tickets/{id}

// Settings
GET    /api/admin/settings
PUT    /api/admin/settings
```

## 🗄️ Database Tables (All Existing)

```sql
-- Already exists
users (id, username, email, password, role, created_at, updated_at)
projects (id, title, description, client_id, developer_id, budget, status, ...)
blog_posts (id, title, content, author, image_url, ...)
contact_messages (id, name, email, subject, message, is_read, ...)
chat_leads (id, name, email, phone, message, status, ...)
transactions (id, payment_id, project_id, amount, commission, status, ...)
activity_logs (id, action, details, user_id, ip_address, ...)
support_tickets (id, subject, message, user_id, user_email, status, priority, ...)
platform_settings (id, key, value, ...)
```

## 🚀 How to Run

### 1. Backend
```bash
cd devlance-backend
mvn clean install
mvn spring-boot:run
```
Backend runs on: http://localhost:8080

### 2. Frontend
```bash
cd devlance-frontend
npm install
npm start
```
Frontend runs on: http://localhost:3000

### 3. Create Admin User
```sql
-- Run in PostgreSQL
INSERT INTO users (username, email, password, role, created_at, updated_at)
VALUES ('admin', 'admin@devlance.com', 
        '$2a$10$encrypted_password_here', 
        'ADMIN', NOW(), NOW());
```

Or use existing SQL file:
```bash
psql -U postgres -d devlance -f create_admin_user.sql
```

## 🔑 Admin Access

1. Login at: http://localhost:3000/login
2. Use admin credentials
3. Access admin panel: http://localhost:3000/admin

## 📱 Sidebar Navigation

Updated `Sidebar.tsx` with all admin pages:
- Dashboard
- Users
- Projects
- Blog Posts
- Messages
- Chat Leads
- **Transactions** (NEW)
- **Reports** (NEW)
- **Activity Logs** (NEW)
- **Support Tickets** (NEW)
- Settings

## 🔒 Security Features

1. **JWT Authentication**: All admin routes require valid token
2. **Role-Based Access**: Only ADMIN role can access /api/admin/*
3. **Route Protection**: AdminRoute component checks role on frontend
4. **CORS**: Configured for localhost:3000
5. **CSRF**: Disabled for REST API (JWT-based)

## 📦 User Roles

Extended User.Role enum:
```java
public enum Role {
    USER,      // Regular user
    CLIENT,    // Project client
    DEVELOPER, // Freelance developer
    ADMIN      // Platform administrator
}
```

## 🎨 Frontend Structure

```
src/
├── components/
│   └── Admin/
│       ├── AdminRoute.tsx (NEW - Route protection)
│       └── Sidebar/
│           └── Sidebar.tsx (UPDATED - Added new links)
├── pages/
│   └── Admin/
│       ├── AdminDashboard.tsx (EXISTING)
│       ├── Users/ (EXISTING)
│       ├── Projects/ (EXISTING)
│       ├── Blog/ (EXISTING)
│       ├── Messages/ (EXISTING)
│       ├── ChatLeads/ (EXISTING)
│       ├── Transactions/ (NEW)
│       ├── Reports/ (NEW)
│       ├── Logs/ (NEW)
│       ├── Tickets/ (NEW)
│       └── Settings/ (EXISTING)
├── services/
│   └── api.ts (EXISTING - Uses same axios instance)
└── App.tsx (UPDATED - Added new routes with AdminRoute)
```

## 🔄 Integration Points

### 1. Authentication Flow
```
User Login → JWT Token → localStorage → api.ts interceptor → Backend
```

### 2. Admin Check Flow
```
Route Access → AdminRoute → Check token → Check role → Allow/Redirect
```

### 3. API Call Flow
```
Admin Page → api.ts service → JWT header → Backend Controller → @PreAuthorize → Database
```

## ✨ Key Features

1. **Single Database**: All data in one PostgreSQL database
2. **Unified Auth**: Same JWT system for all users
3. **Role-Based**: CLIENT, DEVELOPER, ADMIN roles
4. **Real Data**: Admin views actual platform data
5. **Responsive**: Mobile-friendly admin panel
6. **Secure**: Protected routes and endpoints

## 🧪 Testing Admin Features

1. **Create Admin User**: Use SQL script
2. **Login**: Use admin credentials
3. **Access Dashboard**: Navigate to /admin
4. **Test Each Page**: Click sidebar links
5. **Verify Data**: Check real data from database
6. **Test Protection**: Try accessing as non-admin

## 📝 Notes

- All backend controllers already existed
- All entities already existed
- Frontend pages for Transactions, Reports, Logs, Tickets are NEW
- AdminRoute component is NEW for protection
- Everything integrates with existing system
- No separate projects or databases created
- Uses existing authentication and authorization
