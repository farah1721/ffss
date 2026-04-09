# Admin API Endpoints Reference

## 🔐 Authentication Required
All endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

All endpoints require `ADMIN` role.

---

## 📊 Dashboard

### Get Dashboard Statistics
```http
GET /api/admin/dashboard/stats
```

**Response:**
```json
{
  "totalUsers": 150,
  "totalProjects": 45,
  "totalBlogPosts": 23,
  "totalMessages": 89,
  "totalChatLeads": 67
}
```

---

## 👥 Users Management

### Get All Users
```http
GET /api/admin/users
```

### Get User by ID
```http
GET /api/admin/users/{id}
```

### Change User Role
```http
PUT /api/admin/users/{id}/role?role=ADMIN
```

**Roles:** USER, CLIENT, DEVELOPER, ADMIN

### Delete User
```http
DELETE /api/admin/users/{id}
```

---

## 💼 Projects Management

### Get All Projects
```http
GET /api/projects
```

### Get Project by ID
```http
GET /api/projects/{id}
```

### Create Project
```http
POST /api/projects
Content-Type: application/json

{
  "title": "E-commerce Website",
  "description": "Full-stack e-commerce platform",
  "clientId": 5,
  "developerId": 12,
  "budget": 5000.00,
  "status": "ONGOING"
}
```

### Update Project
```http
PUT /api/projects/{id}
```

### Delete Project
```http
DELETE /api/projects/{id}
```

---

## 📝 Blog Posts

### Get All Blog Posts
```http
GET /api/blog-posts
```

### Get Blog Post by ID
```http
GET /api/blog-posts/{id}
```

### Create Blog Post
```http
POST /api/blog-posts
Content-Type: application/json

{
  "title": "10 Tips for Freelancers",
  "content": "Blog content here...",
  "author": "Admin",
  "imageUrl": "https://example.com/image.jpg",
  "tags": "freelancing,tips,career"
}
```

### Update Blog Post
```http
PUT /api/blog-posts/{id}
```

### Delete Blog Post
```http
DELETE /api/blog-posts/{id}
```

---

## ✉️ Contact Messages

### Get All Messages
```http
GET /api/contact
```

### Get Message by ID
```http
GET /api/contact/{id}
```

### Update Message (Mark as Read)
```http
PUT /api/contact/{id}
Content-Type: application/json

{
  "isRead": true
}
```

### Delete Message
```http
DELETE /api/contact/{id}
```

---

## 💬 Chat Leads

### Get All Chat Leads
```http
GET /api/chat-leads
```

### Get Chat Lead by ID
```http
GET /api/chat-leads/{id}
```

### Update Chat Lead Status
```http
PUT /api/chat-leads/{id}
Content-Type: application/json

{
  "status": "CONTACTED"
}
```

### Delete Chat Lead
```http
DELETE /api/chat-leads/{id}
```

---

## 💰 Transactions (NEW)

### Get All Transactions
```http
GET /api/admin/transactions
```

**Response:**
```json
[
  {
    "id": 1,
    "paymentId": "PAY_123456",
    "projectId": 5,
    "amount": 5000.00,
    "commission": 500.00,
    "status": "COMPLETED",
    "createdAt": "2024-01-15T10:30:00"
  }
]
```

### Get Transaction by ID
```http
GET /api/admin/transactions/{id}
```

### Create Transaction
```http
POST /api/admin/transactions
Content-Type: application/json

{
  "paymentId": "PAY_789012",
  "projectId": 8,
  "amount": 3000.00,
  "commission": 300.00,
  "status": "PENDING"
}
```

### Update Transaction
```http
PUT /api/admin/transactions/{id}
```

### Delete Transaction
```http
DELETE /api/admin/transactions/{id}
```

---

## 📋 Activity Logs (NEW)

### Get All Activity Logs
```http
GET /api/admin/activity-logs
```

**Response:**
```json
[
  {
    "id": 1,
    "action": "USER_LOGIN",
    "details": "User logged in successfully",
    "userId": 5,
    "ipAddress": "192.168.1.100",
    "createdAt": "2024-01-15T10:30:00"
  }
]
```

### Search Logs by Action
```http
GET /api/admin/activity-logs/search?action=USER_LOGIN
```

---

## 🎫 Support Tickets (NEW)

### Get All Support Tickets
```http
GET /api/admin/support-tickets
```

**Response:**
```json
[
  {
    "id": 1,
    "subject": "Payment Issue",
    "message": "Cannot process payment",
    "userId": 5,
    "userEmail": "user@example.com",
    "status": "OPEN",
    "priority": "HIGH",
    "createdAt": "2024-01-15T10:30:00",
    "updatedAt": "2024-01-15T10:30:00"
  }
]
```

### Get Ticket by ID
```http
GET /api/admin/support-tickets/{id}
```

### Create Support Ticket
```http
POST /api/admin/support-tickets
Content-Type: application/json

{
  "subject": "Technical Issue",
  "message": "Website not loading",
  "userId": 5,
  "userEmail": "user@example.com",
  "status": "OPEN",
  "priority": "MEDIUM"
}
```

### Update Support Ticket
```http
PUT /api/admin/support-tickets/{id}
Content-Type: application/json

{
  "status": "RESOLVED",
  "priority": "LOW"
}
```

### Delete Support Ticket
```http
DELETE /api/admin/support-tickets/{id}
```

---

## ⚙️ Platform Settings

### Get Platform Settings
```http
GET /api/admin/settings
```

### Update Platform Settings
```http
PUT /api/admin/settings
Content-Type: application/json

{
  "commissionRate": 10.0,
  "maintenanceMode": false,
  "allowRegistration": true
}
```

---

## 📊 Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 204 | No Content (Delete success) |
| 400 | Bad Request |
| 401 | Unauthorized (No token) |
| 403 | Forbidden (Not ADMIN) |
| 404 | Not Found |
| 500 | Server Error |

---

## 🔑 Transaction Statuses

- `PENDING` - Payment initiated
- `COMPLETED` - Payment successful
- `FAILED` - Payment failed
- `REFUNDED` - Payment refunded

---

## 🎫 Ticket Statuses

- `OPEN` - New ticket
- `IN_PROGRESS` - Being worked on
- `RESOLVED` - Issue resolved
- `CLOSED` - Ticket closed

---

## 🚨 Ticket Priorities

- `LOW` - Can wait
- `MEDIUM` - Normal priority
- `HIGH` - Important
- `URGENT` - Critical issue

---

## 📝 Project Statuses

- `PENDING` - Awaiting approval
- `ONGOING` - In progress
- `COMPLETED` - Finished
- `CANCELLED` - Cancelled

---

## 🧪 Testing with cURL

### Example: Get All Users
```bash
curl -X GET http://localhost:8080/api/admin/users \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Example: Create Transaction
```bash
curl -X POST http://localhost:8080/api/admin/transactions \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "paymentId": "PAY_TEST_001",
    "projectId": 1,
    "amount": 1000.00,
    "commission": 100.00,
    "status": "COMPLETED"
  }'
```

---

## 📦 Integration Notes

- All endpoints use existing backend controllers
- All endpoints use existing database tables
- All endpoints require JWT authentication
- All endpoints require ADMIN role
- CORS enabled for localhost:3000
- Session management: Stateless (JWT)

---

## 🎯 Frontend Integration

The frontend uses these endpoints through `api.ts`:

```typescript
// Example usage in React component
import api from '../../../services/api';

const loadTransactions = async () => {
  const response = await api.get('/admin/transactions');
  setTransactions(response.data);
};
```

The JWT token is automatically added by axios interceptor.
