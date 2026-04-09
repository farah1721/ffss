# Admin Dashboard Architecture

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         DEVLANCE PLATFORM                        │
│                     (Single Integrated System)                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                          FRONTEND LAYER                          │
│                    React App (localhost:3000)                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ Public Pages │  │ User Pages   │  │ Admin Pages  │          │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤          │
│  │ • Home       │  │ • Dashboard  │  │ • Dashboard  │          │
│  │ • About      │  │ • Profile    │  │ • Users      │          │
│  │ • Services   │  │ • Projects   │  │ • Projects   │          │
│  │ • Portfolio  │  │              │  │ • Blog       │          │
│  │ • Blog       │  │              │  │ • Messages   │          │
│  │ • Contact    │  │              │  │ • Chat Leads │          │
│  │ • Login      │  │              │  │ • Transactions (NEW)    │
│  │ • Signup     │  │              │  │ • Reports (NEW)         │
│  └──────────────┘  └──────────────┘  │ • Logs (NEW)            │
│                                       │ • Tickets (NEW)         │
│                                       │ • Settings   │          │
│                                       └──────────────┘          │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │              AdminRoute Component (NEW)                    │  │
│  │  • Checks JWT token                                        │  │
│  │  • Verifies ADMIN role                                     │  │
│  │  • Redirects non-admin users                               │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │              API Service (api.ts)                          │  │
│  │  • Axios instance                                          │  │
│  │  • JWT token interceptor                                   │  │
│  │  • Base URL: http://localhost:8080/api                     │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
└───────────────────────────┬───────────────────────────────────────┘
                            │
                            │ HTTP Requests + JWT Token
                            │
┌───────────────────────────▼───────────────────────────────────────┐
│                         BACKEND LAYER                              │
│              Spring Boot App (localhost:8080)                      │
├────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │                    Security Layer                             │ │
│  ├──────────────────────────────────────────────────────────────┤ │
│  │ • JwtAuthenticationFilter                                     │ │
│  │ • SecurityConfig (CORS, CSRF)                                 │ │
│  │ • @PreAuthorize("hasRole('ADMIN')")                           │ │
│  └──────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │                    Controller Layer                           │ │
│  ├──────────────────────────────────────────────────────────────┤ │
│  │ Public Endpoints:                                             │ │
│  │ • AuthController         (/api/auth/*)                        │ │
│  │ • BlogPostController     (/api/blog-posts/*)                  │ │
│  │ • ProjectController      (/api/projects/*)                    │ │
│  │ • ContactController      (/api/contact/*)                     │ │
│  │ • ChatLeadController     (/api/chat-leads/*)                  │ │
│  │                                                                │ │
│  │ Admin Endpoints (ADMIN role required):                        │ │
│  │ • UserController         (/api/admin/users/*)                 │ │
│  │ • AdminDashboardController (/api/admin/dashboard/*)           │ │
│  │ • TransactionController  (/api/admin/transactions/*)          │ │
│  │ • ActivityLogController  (/api/admin/activity-logs/*)         │ │
│  │ • SupportTicketController (/api/admin/support-tickets/*)      │ │
│  │ • PlatformSettingsController (/api/admin/settings/*)          │ │
│  └──────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │                     Service Layer                             │ │
│  ├──────────────────────────────────────────────────────────────┤ │
│  │ • AuthService                                                 │ │
│  │ • UserService                                                 │ │
│  │ • ProjectService                                              │ │
│  │ • BlogPostService                                             │ │
│  │ • ContactMessageService                                       │ │
│  │ • ChatLeadService                                             │ │
│  │ • TransactionService                                          │ │
│  │ • ActivityLogService                                          │ │
│  │ • SupportTicketService                                        │ │
│  │ • AdminDashboardService                                       │ │
│  │ • PlatformSettingsService                                     │ │
│  └──────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │                   Repository Layer                            │ │
│  ├──────────────────────────────────────────────────────────────┤ │
│  │ • UserRepository                                              │ │
│  │ • ProjectRepository                                           │ │
│  │ • BlogPostRepository                                          │ │
│  │ • ContactMessageRepository                                    │ │
│  │ • ChatLeadRepository                                          │ │
│  │ • TransactionRepository                                       │ │
│  │ • ActivityLogRepository                                       │ │
│  │ • SupportTicketRepository                                     │ │
│  │ • PlatformSettingsRepository                                  │ │
│  └──────────────────────────────────────────────────────────────┘ │
│                                                                     │
└───────────────────────────┬─────────────────────────────────────────┘
                            │
                            │ JPA/Hibernate
                            │
┌───────────────────────────▼─────────────────────────────────────────┐
│                        DATABASE LAYER                                │
│                  PostgreSQL (localhost:5432)                         │
├──────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  Database: devlance                                                   │
│                                                                       │
│  Tables:                                                              │
│  ┌────────────────────┐  ┌────────────────────┐                     │
│  │ users              │  │ projects           │                     │
│  ├────────────────────┤  ├────────────────────┤                     │
│  │ • id               │  │ • id               │                     │
│  │ • username         │  │ • title            │                     │
│  │ • email            │  │ • description      │                     │
│  │ • password         │  │ • client_id        │                     │
│  │ • role (EXTENDED)  │  │ • developer_id     │                     │
│  │   - USER           │  │ • budget           │                     │
│  │   - CLIENT (NEW)   │  │ • status           │                     │
│  │   - DEVELOPER (NEW)│  │ • created_at       │                     │
│  │   - ADMIN          │  │ • updated_at       │                     │
│  │ • created_at       │  └────────────────────┘                     │
│  │ • updated_at       │                                              │
│  └────────────────────┘                                              │
│                                                                       │
│  ┌────────────────────┐  ┌────────────────────┐                     │
│  │ blog_posts         │  │ contact_messages   │                     │
│  ├────────────────────┤  ├────────────────────┤                     │
│  │ • id               │  │ • id               │                     │
│  │ • title            │  │ • name             │                     │
│  │ • content          │  │ • email            │                     │
│  │ • author           │  │ • subject          │                     │
│  │ • image_url        │  │ • message          │                     │
│  │ • tags             │  │ • is_read          │                     │
│  │ • created_at       │  │ • created_at       │                     │
│  │ • updated_at       │  └────────────────────┘                     │
│  └────────────────────┘                                              │
│                                                                       │
│  ┌────────────────────┐  ┌────────────────────┐                     │
│  │ chat_leads         │  │ transactions       │                     │
│  ├────────────────────┤  ├────────────────────┤                     │
│  │ • id               │  │ • id               │                     │
│  │ • name             │  │ • payment_id       │                     │
│  │ • email            │  │ • project_id       │                     │
│  │ • phone            │  │ • amount           │                     │
│  │ • message          │  │ • commission       │                     │
│  │ • status           │  │ • status           │                     │
│  │ • created_at       │  │ • created_at       │                     │
│  └────────────────────┘  └────────────────────┘                     │
│                                                                       │
│  ┌────────────────────┐  ┌────────────────────┐                     │
│  │ activity_logs      │  │ support_tickets    │                     │
│  ├────────────────────┤  ├────────────────────┤                     │
│  │ • id               │  │ • id               │                     │
│  │ • action           │  │ • subject          │                     │
│  │ • details          │  │ • message          │                     │
│  │ • user_id          │  │ • user_id          │                     │
│  │ • ip_address       │  │ • user_email       │                     │
│  │ • created_at       │  │ • status           │                     │
│  └────────────────────┘  │ • priority         │                     │
│                          │ • created_at       │                     │
│  ┌────────────────────┐  │ • updated_at       │                     │
│  │ platform_settings  │  └────────────────────┘                     │
│  ├────────────────────┤                                              │
│  │ • id               │                                              │
│  │ • key              │                                              │
│  │ • value            │                                              │
│  │ • created_at       │                                              │
│  │ • updated_at       │                                              │
│  └────────────────────┘                                              │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘
```

## 🔄 Request Flow

### Admin Dashboard Access Flow

```
1. User Login
   ├─> Frontend: Login page (/login)
   ├─> POST /api/auth/login
   ├─> Backend: AuthController
   ├─> Validate credentials
   ├─> Generate JWT token
   └─> Return: { token, username, email, role }

2. Store Auth Data
   ├─> localStorage.setItem('token', jwt)
   └─> localStorage.setItem('user', JSON.stringify(userData))

3. Navigate to Admin
   ├─> User clicks /admin link
   ├─> AdminRoute component checks:
   │   ├─> Token exists?
   │   ├─> User data exists?
   │   └─> Role === 'ADMIN'?
   └─> Allow access or redirect

4. Load Admin Data
   ├─> Frontend: AdminDashboard component
   ├─> GET /api/admin/users (with JWT header)
   ├─> GET /api/projects (with JWT header)
   ├─> GET /api/blog-posts (with JWT header)
   ├─> GET /api/contact (with JWT header)
   └─> GET /api/chat-leads (with JWT header)

5. Backend Processing
   ├─> JwtAuthenticationFilter validates token
   ├─> Extract user from token
   ├─> Check @PreAuthorize("hasRole('ADMIN')")
   ├─> Controller processes request
   ├─> Service layer business logic
   ├─> Repository queries database
   └─> Return data to frontend

6. Display Data
   └─> Frontend renders admin dashboard with real data
```

## 🔐 Security Flow

```
┌──────────────┐
│ User Request │
└──────┬───────┘
       │
       ▼
┌─────────────────────────┐
│ Axios Interceptor       │
│ Adds JWT to header      │
└──────┬──────────────────┘
       │
       ▼
┌─────────────────────────┐
│ JwtAuthenticationFilter │
│ Validates token         │
│ Extracts user info      │
└──────┬──────────────────┘
       │
       ▼
┌─────────────────────────┐
│ @PreAuthorize           │
│ Checks ADMIN role       │
└──────┬──────────────────┘
       │
       ├─> ✅ ADMIN → Allow
       │
       └─> ❌ Not ADMIN → 403 Forbidden
```

## 📊 Data Flow Example: View Transactions

```
Frontend                    Backend                     Database
────────                    ───────                     ────────

AdminTransactions.tsx
    │
    ├─> useEffect()
    │
    ├─> api.get('/admin/transactions')
    │       │
    │       └─> Axios adds JWT header
    │
    ├────────────────────────────────────────────────────────────>
                                │
                                ├─> JwtAuthenticationFilter
                                │   validates token
                                │
                                ├─> @PreAuthorize checks ADMIN
                                │
                                ├─> TransactionController
                                │   .getAll()
                                │
                                ├─> TransactionService
                                │   .getAll()
                                │
                                ├─> TransactionRepository
                                │   .findAll()
                                │
                                ├──────────────────────────────────>
                                                        │
                                                        ├─> SELECT * FROM transactions
                                                        │
                                <──────────────────────┴─────────────
                                │
                                ├─> Return List<Transaction>
                                │
    <────────────────────────────┘
    │
    ├─> setTransactions(response.data)
    │
    └─> Render table with transaction data
```

## 🎯 Integration Points Summary

| Component | Status | Notes |
|-----------|--------|-------|
| Database | ✅ EXISTING | PostgreSQL devlance |
| Backend | ✅ EXISTING | Spring Boot app |
| Entities | ✅ EXISTING | All entities present |
| Controllers | ✅ EXISTING | All controllers present |
| Services | ✅ EXISTING | All services present |
| Repositories | ✅ EXISTING | All repositories present |
| JWT Auth | ✅ EXISTING | Token system working |
| Frontend App | ✅ EXISTING | React app extended |
| Admin Pages | ⚡ EXTENDED | 4 new pages added |
| AdminRoute | ⚡ NEW | Route protection |
| User Roles | ⚡ EXTENDED | Added CLIENT, DEVELOPER |

**Legend:**
- ✅ EXISTING = Already in project
- ⚡ EXTENDED = Modified existing
- ⚡ NEW = Newly created

## 🎉 Result

A fully integrated admin dashboard that seamlessly works with the existing DevLance platform. No separate systems, no duplicate code, everything connected.
