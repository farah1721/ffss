# 🚀 Reports API - Quick Reference

## 📡 BACKEND ENDPOINTS

### Base URL
```
http://localhost:8080/api/admin/reports
```

### Authentication
```
Authorization: Bearer <jwt_token>
```

---

## 🔥 ENDPOINTS

### 1. Summary Statistics
```http
GET /api/admin/reports/summary?range=30d
```

**Parameters:**
- `range`: `7d` | `30d` | `1y`

**Response:**
```json
{
  "totalUsers": 1250,
  "totalProjects": 340,
  "totalMessages": 890,
  "totalBlogs": 156,
  "totalLeads": 420,
  "userGrowth": 12.5,
  "projectGrowth": 8.3,
  "messageGrowth": 15.7,
  "blogGrowth": 5.2,
  "leadGrowth": 18.9
}
```

---

### 2. User Growth
```http
GET /api/admin/reports/user-growth?range=30d
```

**Response:**
```json
[
  { "name": "Week 1", "value": 120, "users": 120 },
  { "name": "Week 2", "value": 135, "users": 135 }
]
```

---

### 3. Projects Stats
```http
GET /api/admin/reports/projects-stats?range=30d
```

**Response:**
```json
[
  { "name": "Jan", "value": 25, "projects": 25 },
  { "name": "Feb", "value": 32, "projects": 32 }
]
```

---

### 4. Messages Activity
```http
GET /api/admin/reports/messages-activity?range=30d
```

**Response:**
```json
[
  { "name": "Period 1", "value": 85, "messages": 85 },
  { "name": "Period 2", "value": 92, "messages": 92 }
]
```

---

### 5. Leads Distribution
```http
GET /api/admin/reports/leads-distribution
```

**Response:**
```json
[
  { "name": "Web Development", "value": 35 },
  { "name": "Mobile Apps", "value": 25 },
  { "name": "UI/UX Design", "value": 20 }
]
```

---

### 6. Top Users
```http
GET /api/admin/reports/top-users
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "activityCount": 150
  }
]
```

---

### 7. Recent Activities
```http
GET /api/admin/reports/recent-activities
```

**Response:**
```json
[
  {
    "id": 1,
    "type": "user",
    "description": "New user registered",
    "timestamp": "2024-01-15T10:30:00",
    "user": "John Doe"
  }
]
```

---

## 💻 FRONTEND USAGE

### Import Service
```typescript
import { reportsService } from '../../../services/api';
```

### API Calls
```typescript
// Get summary
const summary = await reportsService.getSummary('30d');

// Get user growth
const userGrowth = await reportsService.getUserGrowth('7d');

// Get projects stats
const projects = await reportsService.getProjectsStats('1y');

// Get messages activity
const messages = await reportsService.getMessagesActivity('30d');

// Get leads distribution
const leads = await reportsService.getLeadsDistribution();

// Get top users
const topUsers = await reportsService.getTopUsers();

// Get recent activities
const activities = await reportsService.getRecentActivities();
```

### Load All Data
```typescript
const loadReportsData = async () => {
  const rangeParam = '30d'; // or '7d', '1y'
  
  const [summaryRes, userGrowthRes, projectsRes, messagesRes, 
         leadsRes, topUsersRes, activitiesRes] = await Promise.all([
    reportsService.getSummary(rangeParam),
    reportsService.getUserGrowth(rangeParam),
    reportsService.getProjectsStats(rangeParam),
    reportsService.getMessagesActivity(rangeParam),
    reportsService.getLeadsDistribution(),
    reportsService.getTopUsers(),
    reportsService.getRecentActivities()
  ]);
  
  // Use the data
  setStats(summaryRes.data);
  setUserGrowthData(userGrowthRes.data);
  // ... etc
};
```

---

## 🔧 TESTING WITH CURL

### Get Summary
```bash
curl -X GET "http://localhost:8080/api/admin/reports/summary?range=30d" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get User Growth
```bash
curl -X GET "http://localhost:8080/api/admin/reports/user-growth?range=7d" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Top Users
```bash
curl -X GET "http://localhost:8080/api/admin/reports/top-users" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 📊 DATA MAPPING

### Frontend Filter → Backend Parameter
```
'7days'  → '7d'
'30days' → '30d'
'1year'  → '1y'
```

### Chart Data Keys
```
User Growth:     { name, value, users }
Projects Stats:  { name, value, projects }
Messages:        { name, value, messages }
Leads:           { name, value }
```

---

## 🐛 ERROR HANDLING

### Try-Catch Pattern
```typescript
try {
  const response = await reportsService.getSummary('30d');
  setStats(response.data);
} catch (error) {
  console.error('Error loading reports:', error);
  // Set fallback empty data
  setStats({
    totalUsers: 0,
    totalProjects: 0,
    // ... etc
  });
}
```

---

## 🔐 SECURITY

### Required
- ✅ Valid JWT token
- ✅ ADMIN role
- ✅ Token in Authorization header

### Unauthorized Response
```json
{
  "status": 401,
  "error": "Unauthorized"
}
```

### Forbidden Response
```json
{
  "status": 403,
  "error": "Forbidden"
}
```

---

## 📁 FILE LOCATIONS

### Backend
```
controller/ReportsController.java
service/ReportsService.java
dto/ReportsSummary.java
dto/ChartDataPoint.java
dto/TopUserReport.java
dto/RecentActivityReport.java
```

### Frontend
```
services/api.ts (reportsService)
pages/Admin/Reports/AdminReports.tsx
```

---

## ✅ QUICK TEST

1. **Start Backend:**
   ```bash
   cd devlance-backend
   mvn spring-boot:run
   ```

2. **Start Frontend:**
   ```bash
   cd devlance-frontend
   npm start
   ```

3. **Login:**
   - Go to http://localhost:3000/login
   - Username: `admin`
   - Password: `admin123`

4. **View Reports:**
   - Go to http://localhost:3000/admin/reports
   - All data should load from backend

5. **Test Filters:**
   - Click "7 Days" → Data updates
   - Click "30 Days" → Data updates
   - Click "1 Year" → Data updates

---

## 🎯 SUCCESS INDICATORS

```
✅ Summary cards show real numbers
✅ Charts display actual data
✅ Tables populated from database
✅ Filters trigger API calls
✅ Loading spinner shows during fetch
✅ No console errors
✅ Export features work
```

---

**Status: ✅ READY TO USE**

All endpoints are live and functional!
