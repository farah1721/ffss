# Admin User Setup Guide

## Method 1: Using SQL Script (Recommended)

1. Start your PostgreSQL database
2. Run the initialization script:
```bash
psql -U postgres -d devlance -f src/main/resources/sql/init_admin_data.sql
```

This creates:
- Admin user (email: admin@devlance.com, password: Admin@123)
- Sample platform settings
- Sample projects, transactions, and support tickets
- Activity logs

## Method 2: Manual Setup

### Step 1: Create User via API
```bash
POST http://localhost:8080/api/auth/signup
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@devlance.com",
  "password": "Admin@123"
}
```

### Step 2: Update Role in Database
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@devlance.com';
```

### Step 3: Login to Get JWT Token
```bash
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "admin@devlance.com",
  "password": "Admin@123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "admin",
  "email": "admin@devlance.com",
  "role": "ADMIN"
}
```

### Step 4: Access Admin Dashboard
```bash
GET http://localhost:8080/api/admin/dashboard/stats
Authorization: Bearer <your_jwt_token>
```

## Testing Admin Endpoints

### Get Dashboard Statistics
```bash
curl -X GET http://localhost:8080/api/admin/dashboard/stats \
  -H "Authorization: Bearer <token>"
```

### Get All Users
```bash
curl -X GET http://localhost:8080/api/admin/users \
  -H "Authorization: Bearer <token>"
```

### Change User Role
```bash
curl -X PUT "http://localhost:8080/api/admin/users/2/role?role=ADMIN" \
  -H "Authorization: Bearer <token>"
```

### Get Platform Settings
```bash
curl -X GET http://localhost:8080/api/admin/settings \
  -H "Authorization: Bearer <token>"
```

### Update Platform Settings
```bash
curl -X PUT http://localhost:8080/api/admin/settings \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "commissionRate": 12.5,
    "registrationEnabled": true,
    "maintenanceMode": false,
    "aiSystemEnabled": true
  }'
```

## Security Notes

1. **Change Default Password**: Immediately change the default admin password after first login
2. **JWT Secret**: Update the JWT secret in application.properties for production
3. **Database Password**: Use strong database passwords
4. **HTTPS**: Enable HTTPS in production
5. **CORS**: Update allowed origins for your frontend domain

## Troubleshooting

### 403 Forbidden Error
- Ensure user has ROLE_ADMIN (not just "ADMIN")
- Check JWT token is valid and not expired
- Verify Authorization header format: "Bearer <token>"

### 401 Unauthorized Error
- Token may be expired (24 hours default)
- Login again to get a new token
- Check token is included in request header

### Cannot Access Admin Endpoints
- Verify user role in database:
```sql
SELECT id, username, email, role FROM users WHERE email = 'admin@devlance.com';
```
- Role should be 'ADMIN', not 'USER'
