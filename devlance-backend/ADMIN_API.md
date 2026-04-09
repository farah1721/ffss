# DevLance Admin Dashboard API

## Overview
Backend API endpoints for the DevLance Admin Dashboard. All endpoints require JWT authentication with ROLE_ADMIN.

## Authentication
Include JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Admin Dashboard Endpoints

### Dashboard Statistics
**GET** `/api/admin/dashboard/stats`
- Returns dashboard overview statistics
- Response:
```json
{
  "totalUsers": 150,
  "activeDevelopers": 45,
  "activeClients": 60,
  "totalProjects": 89,
  "ongoingProjects": 23,
  "completedProjects": 55,
  "totalRevenue": 125000.00,
  "monthlyRevenue": 15000.00
}
```

### User Management

**GET** `/api/admin/users`
- Get all users (passwords excluded)

**GET** `/api/admin/users/{id}`
- Get user by ID

**PUT** `/api/admin/users/{id}/role?role=ADMIN`
- Change user role (USER or ADMIN)

**DELETE** `/api/admin/users/{id}`
- Delete user

### Transaction Management

**GET** `/api/admin/transactions`
- Get all transactions

**GET** `/api/admin/transactions/{id}`
- Get transaction by ID

**POST** `/api/admin/transactions`
- Create new transaction
```json
{
  "paymentId": "PAY-12345",
  "projectId": 1,
  "amount": 5000.00,
  "commission": 500.00,
  "status": "COMPLETED"
}
```

**PUT** `/api/admin/transactions/{id}`
- Update transaction status

**DELETE** `/api/admin/transactions/{id}`
- Delete transaction

### Platform Settings

**GET** `/api/admin/settings`
- Get platform configuration

**PUT** `/api/admin/settings`
- Update platform settings
```json
{
  "commissionRate": 10.0,
  "registrationEnabled": true,
  "maintenanceMode": false,
  "aiSystemEnabled": true,
  "emailConfig": "smtp.example.com",
  "brandingSettings": "{\"logo\":\"url\",\"colors\":{}}"
}
```

### Activity Logs

**GET** `/api/admin/activity-logs`
- Get all activity logs

**GET** `/api/admin/activity-logs/search?action=login`
- Search logs by action

### Support Tickets

**GET** `/api/admin/support-tickets`
- Get all support tickets

**GET** `/api/admin/support-tickets/{id}`
- Get ticket by ID

**POST** `/api/admin/support-tickets`
- Create new ticket
```json
{
  "subject": "Payment Issue",
  "message": "Unable to process payment",
  "userId": 5,
  "userEmail": "user@example.com",
  "status": "OPEN",
  "priority": "HIGH"
}
```

**PUT** `/api/admin/support-tickets/{id}`
- Update ticket status/priority

**DELETE** `/api/admin/support-tickets/{id}`
- Delete ticket

## Enums

### Transaction Status
- PENDING
- COMPLETED
- FAILED
- REFUNDED

### Project Status
- PENDING
- ONGOING
- COMPLETED
- CANCELLED

### Support Ticket Status
- OPEN
- IN_PROGRESS
- RESOLVED
- CLOSED

### Support Ticket Priority
- LOW
- MEDIUM
- HIGH
- URGENT

### User Role
- USER
- ADMIN

## Security Features
- JWT token validation
- Role-based access control (@PreAuthorize)
- All admin endpoints require ROLE_ADMIN
- Activity logging for audit trail
- IP address tracking

## Database Tables Created
- `users` - User accounts
- `projects` - Project management
- `transactions` - Payment tracking
- `platform_settings` - System configuration
- `activity_logs` - Audit trail
- `support_tickets` - Customer support
- `blog_posts` - Blog content
- `contact_messages` - Contact form submissions
- `chat_leads` - Chat inquiries

## Testing Admin Endpoints

1. Create admin user via signup:
```bash
POST /api/auth/signup
{
  "username": "admin",
  "email": "admin@devlance.com",
  "password": "Admin@123"
}
```

2. Manually update user role in database:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@devlance.com';
```

3. Login to get JWT token:
```bash
POST /api/auth/login
{
  "email": "admin@devlance.com",
  "password": "Admin@123"
}
```

4. Use token to access admin endpoints:
```bash
GET /api/admin/dashboard/stats
Authorization: Bearer <token>
```

## CORS Configuration
Allowed origins:
- http://localhost:3000
- http://localhost:4200

Update in SecurityConfig for production deployment.
