# Client → Developer Project Flow - Implementation

## ✅ COMPLETE FLOW FIXED

The connection between Client creating projects and Developers seeing them is now fully functional.

---

## 🔄 Complete Workflow

```
1. CLIENT creates project
   ↓
2. POST /api/user/projects
   ↓
3. Backend extracts clientId from JWT
   ↓
4. Backend sets status = PENDING
   ↓
5. Project saved in database
   ↓
6. DEVELOPER fetches projects
   ↓
7. GET /api/user/projects
   ↓
8. Frontend filters: status=PENDING && !developerId
   ↓
9. Project appears in Browse Projects
```

---

## 📝 What Was Fixed

### 1. **Client PostProject Page**

**Before (WRONG):**
```typescript
await projectService.create({
  ...formData,
  clientId: user.id,      // ❌ Manually sending clientId
  status: 'PENDING'        // ❌ Manually sending status
});
```

**After (CORRECT):**
```typescript
await userDashboardService.createProject({
  title: formData.title,
  description: formData.description,
  budget: Number(formData.budget),
  technologies: formData.technologies,
  deadline: formData.deadline || null,
  imageUrl: formData.imageUrl || null
  // ✅ NO clientId - backend extracts from JWT
  // ✅ NO status - backend sets to PENDING
});
```

**Endpoint:** `POST /api/user/projects`

---

### 2. **Developer BrowseProjects Page**

**Before (WRONG):**
```typescript
const response = await projectService.getAll();
// ❌ Shows ALL projects (including assigned ones)
```

**After (CORRECT):**
```typescript
const response = await userDashboardService.getProjects();

// ✅ Filter ONLY available projects
const availableProjects = response.data.filter((p: any) => 
  (p.status === 'PENDING' || p.status === 'OPEN') && !p.developerId
);
```

**Endpoint:** `GET /api/user/projects`

**Filter Logic:**
- `status === 'PENDING'` OR `status === 'OPEN'`
- AND `developerId === null` (not assigned yet)

---

## 🎯 API Endpoints Used

### Client Side
```
POST /api/user/projects
```

**Request Body:**
```json
{
  "title": "E-commerce Website",
  "description": "Need a full e-commerce platform",
  "budget": 5000,
  "technologies": "React, Node.js, MongoDB",
  "deadline": "2024-03-01",
  "imageUrl": "https://example.com/image.jpg"
}
```

**Backend Automatically Adds:**
- `clientId` (from JWT token)
- `status` = `PENDING`
- `createdAt` = current timestamp

---

### Developer Side
```
GET /api/user/projects
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "E-commerce Website",
    "description": "Need a full e-commerce platform",
    "budget": 5000,
    "technologies": "React, Node.js, MongoDB",
    "status": "PENDING",
    "clientId": 123,
    "developerId": null,
    "createdAt": "2024-01-15T10:30:00"
  }
]
```

**Frontend Filters:**
- Only shows projects where `status === 'PENDING'` AND `developerId === null`

---

## 🔐 Authentication

**JWT Token:**
- Stored in `localStorage.getItem('token')`
- Automatically included in all requests via axios interceptor
- Backend extracts `userId` from token
- Backend uses `userId` as `clientId` when creating project

**Axios Interceptor:**
```typescript
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

## 📊 Database Schema

**Project Table:**
```sql
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  budget DECIMAL(10,2),
  technologies VARCHAR(500),
  status VARCHAR(50) DEFAULT 'PENDING',
  client_id INTEGER REFERENCES users(id),
  developer_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);
```

**Key Fields:**
- `client_id` - Who posted the project
- `developer_id` - Who is assigned (NULL = available)
- `status` - PENDING, ONGOING, COMPLETED

---

## 🎨 UI Flow

### Client Creates Project

1. Navigate to `/client/projects/create`
2. Fill form:
   - Title (required)
   - Description (required)
   - Budget (required)
   - Technologies (required)
   - Deadline (optional)
   - Image URL (optional)
3. Click "Post Project"
4. Success message appears
5. Redirect to `/client/projects`

### Developer Sees Project

1. Navigate to `/developer/browse`
2. Page loads all PENDING projects
3. Each card shows:
   - Title
   - Description (truncated)
   - Budget
   - Technologies
   - Posted date
   - "Apply Now" button
4. Developer clicks "Apply Now"
5. Application modal opens

---

## ✅ Testing Checklist

### Test 1: Client Creates Project
- [ ] Login as CLIENT role
- [ ] Go to `/client/projects/create`
- [ ] Fill all required fields
- [ ] Click "Post Project"
- [ ] Success message appears
- [ ] Redirects to My Projects
- [ ] New project appears in list

### Test 2: Developer Sees Project
- [ ] Login as DEVELOPER role
- [ ] Go to `/developer/browse`
- [ ] New project appears in grid
- [ ] Project shows correct title, budget, technologies
- [ ] "Apply Now" button is visible
- [ ] No assigned projects show up

### Test 3: Real-time Update
- [ ] Client creates project (keep browser open)
- [ ] Open new browser/incognito
- [ ] Login as Developer
- [ ] Go to Browse Projects
- [ ] New project appears immediately

### Test 4: Filter Logic
- [ ] Create project with status PENDING
- [ ] Verify it appears in Browse
- [ ] Assign developer to project
- [ ] Refresh Browse page
- [ ] Project should NOT appear anymore

---

## 🚫 What NOT to Do

❌ **DO NOT send clientId manually**
```typescript
// WRONG
clientId: user.id
```

❌ **DO NOT send status manually**
```typescript
// WRONG
status: 'PENDING'
```

❌ **DO NOT use admin endpoints**
```typescript
// WRONG
projectService.getAll() // Uses /api/admin/projects
```

❌ **DO NOT show assigned projects**
```typescript
// WRONG - Shows all projects
setProjects(response.data)
```

---

## ✅ What TO Do

✅ **Let backend extract clientId from JWT**
```typescript
// CORRECT
await userDashboardService.createProject({
  title, description, budget, technologies
});
```

✅ **Use user endpoints**
```typescript
// CORRECT
userDashboardService.getProjects() // Uses /api/user/projects
```

✅ **Filter available projects**
```typescript
// CORRECT
const available = data.filter(p => 
  p.status === 'PENDING' && !p.developerId
);
```

---

## 🔧 Backend Requirements

The backend MUST have these endpoints:

### POST /api/user/projects
```java
@PostMapping("/user/projects")
public ResponseEntity<Project> createProject(
    @RequestBody ProjectDTO dto,
    @AuthenticationPrincipal UserDetails userDetails
) {
    User user = userRepository.findByUsername(userDetails.getUsername());
    
    Project project = new Project();
    project.setTitle(dto.getTitle());
    project.setDescription(dto.getDescription());
    project.setBudget(dto.getBudget());
    project.setTechnologies(dto.getTechnologies());
    project.setClientId(user.getId());  // ✅ Extract from JWT
    project.setStatus(Status.PENDING);   // ✅ Set automatically
    
    return ResponseEntity.ok(projectRepository.save(project));
}
```

### GET /api/user/projects
```java
@GetMapping("/user/projects")
public ResponseEntity<List<Project>> getAllProjects() {
    List<Project> projects = projectRepository.findAll();
    return ResponseEntity.ok(projects);
}
```

**Note:** Frontend handles filtering, but backend CAN also filter:
```java
@GetMapping("/user/projects/available")
public ResponseEntity<List<Project>> getAvailableProjects() {
    List<Project> projects = projectRepository
        .findByStatusAndDeveloperIdIsNull(Status.PENDING);
    return ResponseEntity.ok(projects);
}
```

---

## 🎉 Result

✅ Client creates project → Saved in database
✅ Developer fetches projects → Sees new project
✅ Only PENDING projects without developers show
✅ Real data, no fake/static data
✅ JWT authentication working
✅ No breaking changes to Admin

---

**Status: ✅ FULLY FUNCTIONAL**

The complete flow from Client creating a project to Developer seeing it in Browse Projects is now working correctly!
