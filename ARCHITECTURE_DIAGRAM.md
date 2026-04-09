# 🏗️ Admin Projects - Architecture Diagram

## 📊 Complete Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                    http://localhost:3000                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      AdminProjects.tsx                          │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  State Management:                                        │ │
│  │  • projects: Project[]                                    │ │
│  │  • loading: boolean                                       │ │
│  │  • showModal: boolean                                     │ │
│  │  • formData: ProjectForm                                  │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  UI Components:                                           │ │
│  │  • Project Cards (Grid Layout)                            │ │
│  │  • Add/Edit Modal                                         │ │
│  │  • Delete Confirmation Modal                              │ │
│  │  • Loading Spinner                                        │ │
│  │  • Empty State                                            │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         api.ts (Services)                       │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  projectService:                                          │ │
│  │  • getAll()      → GET /admin/projects                    │ │
│  │  • create(data)  → POST /admin/projects                   │ │
│  │  • update(id)    → PUT /admin/projects/{id}               │ │
│  │  • delete(id)    → DELETE /admin/projects/{id}            │ │
│  │  • updateStatus() → PATCH /admin/projects/{id}/status     │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  Axios Interceptor:                                       │ │
│  │  • Adds JWT token to all requests                         │ │
│  │  • Authorization: Bearer <token>                          │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    HTTP REQUEST (JSON)                          │
│              http://localhost:8080/api/admin/projects           │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                  AdminProjectController.java                    │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  @RestController                                          │ │
│  │  @RequestMapping("/api/admin/projects")                   │ │
│  │  @PreAuthorize("hasRole('ADMIN')")                        │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  Endpoints:                                               │ │
│  │  • GET    /                  → getAll()                   │ │
│  │  • GET    /{id}              → getById(id)                │ │
│  │  • POST   /                  → create(project)            │ │
│  │  • PUT    /{id}              → update(id, project)        │ │
│  │  • DELETE /{id}              → delete(id)                 │ │
│  │  • PATCH  /{id}/status       → updateStatus(id, status)   │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      ProjectService.java                        │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  Business Logic:                                          │ │
│  │  • getAll()                                               │ │
│  │  • getById(id)                                            │ │
│  │  • create(project)                                        │ │
│  │  • update(id, project)                                    │ │
│  │  • updateStatus(id, status)                               │ │
│  │  • delete(id)                                             │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    ProjectRepository.java                       │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  JpaRepository<Project, Long>                             │ │
│  │  • findAll()                                              │ │
│  │  • findById(id)                                           │ │
│  │  • save(project)                                          │ │
│  │  • deleteById(id)                                         │ │
│  │  • findByStatus(status)                                   │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      PostgreSQL Database                        │
│                         (devlance)                              │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  Table: projects                                          │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │ id              BIGSERIAL PRIMARY KEY               │ │ │
│  │  │ title           VARCHAR(255) NOT NULL               │ │ │
│  │  │ description     TEXT                                │ │ │
│  │  │ image_url       VARCHAR(500)                        │ │ │
│  │  │ project_url     VARCHAR(500)                        │ │ │
│  │  │ technologies    VARCHAR(500)                        │ │ │
│  │  │ status          VARCHAR(50) DEFAULT 'ACTIVE'        │ │ │
│  │  │ created_at      TIMESTAMP DEFAULT NOW()             │ │ │
│  │  │ updated_at      TIMESTAMP DEFAULT NOW()             │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Status Conversion Flow

```
Frontend (UI)          API Layer           Backend (DB)
─────────────          ─────────           ────────────
"Active"      ──────►  "ACTIVE"    ──────►  ACTIVE
"Inactive"    ──────►  "INACTIVE"  ──────►  INACTIVE

ACTIVE        ◄──────  "ACTIVE"    ◄──────  "Active"
INACTIVE      ◄──────  "INACTIVE"  ◄──────  "Inactive"
```

## 🔐 Security Flow

```
┌──────────────┐
│   Browser    │
│  (User)      │
└──────┬───────┘
       │ 1. Login (username/password)
       ▼
┌──────────────────┐
│  Auth Service    │
│  /api/auth/login │
└──────┬───────────┘
       │ 2. Returns JWT Token
       ▼
┌──────────────────┐
│  localStorage    │
│  token: "eyJ..." │
└──────┬───────────┘
       │ 3. Token attached to all requests
       ▼
┌──────────────────────────┐
│  Axios Interceptor       │
│  Authorization: Bearer   │
└──────┬───────────────────┘
       │ 4. Request with token
       ▼
┌──────────────────────────┐
│  Spring Security         │
│  JWT Filter              │
└──────┬───────────────────┘
       │ 5. Validates token & role
       ▼
┌──────────────────────────┐
│  @PreAuthorize("ADMIN")  │
│  AdminProjectController  │
└──────────────────────────┘
```

## 📦 Component Hierarchy

```
App.tsx
  └── AdminRoute (Protected)
       └── AdminLayout
            ├── Navbar (unchanged)
            ├── Sidebar (unchanged)
            └── AdminProjects.tsx
                 ├── admin-topbar
                 │    └── Add Project Button
                 ├── projects-grid
                 │    ├── project-card (multiple)
                 │    │    ├── project-card-image
                 │    │    ├── project-card-content
                 │    │    │    ├── project-card-header
                 │    │    │    ├── project-card-description
                 │    │    │    ├── project-card-tech
                 │    │    │    └── project-card-footer
                 │    │    │         └── project-card-actions
                 │    │    │              ├── Edit Button
                 │    │    │              ├── Toggle Status Button
                 │    │    │              └── Delete Button
                 │    └── empty-state (if no projects)
                 ├── Add/Edit Modal
                 │    └── Form (title, description, etc.)
                 └── Delete Confirmation Modal
```

## 🎯 Action Flow Examples

### Add Project Flow
```
User clicks "Add Project"
  → setShowModal(true)
  → User fills form
  → User clicks "Create Project"
  → handleSubmit()
  → projectService.create(data)
  → POST /api/admin/projects
  → AdminProjectController.create()
  → ProjectService.create()
  → ProjectRepository.save()
  → Database INSERT
  → Returns new project
  → setProjects([...prev, newProject])
  → setShowModal(false)
  → UI updates with new card
```

### Toggle Status Flow
```
User clicks 🚫 (Active project)
  → handleToggleStatus(project)
  → newStatus = "Inactive"
  → projectService.updateStatus(id, "Inactive")
  → PATCH /api/admin/projects/{id}/status
  → Body: { status: "INACTIVE" }
  → AdminProjectController.updateStatus()
  → ProjectService.updateStatus()
  → ProjectRepository.save()
  → Database UPDATE
  → Returns updated project
  → setProjects(map with updated status)
  → Badge changes to "Inactive"
  → Icon changes to ✅
```

## 📊 Technology Stack

```
┌─────────────────────────────────────────┐
│           FRONTEND                      │
│  • React 18                             │
│  • TypeScript                           │
│  • React Router                         │
│  • Axios                                │
│  • CSS3                                 │
└─────────────────────────────────────────┘
                  │
                  │ HTTP/JSON
                  │
┌─────────────────────────────────────────┐
│           BACKEND                       │
│  • Java 17                              │
│  • Spring Boot 4.0.3                    │
│  • Spring Security                      │
│  • JWT Authentication                   │
│  • JPA/Hibernate                        │
└─────────────────────────────────────────┘
                  │
                  │ JDBC
                  │
┌─────────────────────────────────────────┐
│           DATABASE                      │
│  • PostgreSQL 18                        │
│  • Database: devlance                   │
│  • Table: projects                      │
└─────────────────────────────────────────┘
```

---

## ✅ Everything Connected and Working!

This architecture ensures:
- ✅ Clean separation of concerns
- ✅ Secure authentication & authorization
- ✅ Real-time UI updates
- ✅ Professional user experience
- ✅ Scalable and maintainable code
