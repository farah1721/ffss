# Devlance Backend

Spring Boot 4.0.3 backend application with PostgreSQL 18 database integration.

## Features

- **Authentication System**
  - User signup with password encryption (BCrypt)
  - Login with JWT token generation
  - Role-based access control (Admin/User)
  - Forgot password/reset password functionality

- **Security**
  - JWT-based authentication
  - CSRF protection
  - Input validation and sanitization
  - Password encryption with BCrypt
  - Role-based authorization

- **REST API Endpoints**
  - Users management
  - Projects CRUD
  - Blog Posts CRUD
  - Contact Messages CRUD
  - Chat Leads CRUD
  - Admin Dashboard with statistics
  - Transaction management
  - Platform settings
  - Activity logs & audit trail
  - Support ticket system

## Prerequisites

- Java 17
- PostgreSQL 18
- Maven 3.6+

## Database Setup

1. Create PostgreSQL database:
```sql
CREATE DATABASE devlance;
```

2. Update credentials in `src/main/resources/application.properties`:
```properties
spring.datasource.username=postgres
spring.datasource.password=your_password
```

## Running the Application

```bash
mvn clean install
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

### Blog Posts
- `GET /api/blog-posts` - Get all blog posts (public)
- `GET /api/blog-posts/{id}` - Get blog post by ID (public)
- `POST /api/blog-posts` - Create blog post (Admin only)
- `PUT /api/blog-posts/{id}` - Update blog post (Admin only)
- `DELETE /api/blog-posts/{id}` - Delete blog post (Admin only)

### Projects
- `GET /api/projects` - Get all projects (public)
- `GET /api/projects/{id}` - Get project by ID (public)
- `POST /api/projects` - Create project (Admin only)
- `PUT /api/projects/{id}` - Update project (Admin only)
- `DELETE /api/projects/{id}` - Delete project (Admin only)

### Contact Messages
- `POST /api/contact` - Submit contact message (public)
- `GET /api/contact` - Get all messages (Admin only)
- `GET /api/contact/{id}` - Get message by ID (Admin only)
- `PUT /api/contact/{id}` - Update message (Admin only)
- `DELETE /api/contact/{id}` - Delete message (Admin only)

### Chat Leads
- `POST /api/chat-leads` - Submit chat lead (public)
- `GET /api/chat-leads` - Get all leads (Admin only)
- `GET /api/chat-leads/{id}` - Get lead by ID (Admin only)
- `PUT /api/chat-leads/{id}` - Update lead (Admin only)
- `DELETE /api/chat-leads/{id}` - Delete lead (Admin only)

### Users (Admin Only)
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/{id}` - Get user by ID
- `PUT /api/admin/users/{id}/role` - Change user role
- `DELETE /api/admin/users/{id}` - Delete user

### Admin Dashboard (Admin Only)
- `GET /api/admin/dashboard/stats` - Get dashboard statistics
- `GET /api/admin/transactions` - Get all transactions
- `GET /api/admin/transactions/{id}` - Get transaction by ID
- `POST /api/admin/transactions` - Create transaction
- `PUT /api/admin/transactions/{id}` - Update transaction
- `DELETE /api/admin/transactions/{id}` - Delete transaction

### Platform Settings (Admin Only)
- `GET /api/admin/settings` - Get platform settings
- `PUT /api/admin/settings` - Update platform settings

### Activity Logs (Admin Only)
- `GET /api/admin/activity-logs` - Get all activity logs
- `GET /api/admin/activity-logs/search` - Search logs by action

### Support Tickets (Admin Only)
- `GET /api/admin/support-tickets` - Get all tickets
- `GET /api/admin/support-tickets/{id}` - Get ticket by ID
- `POST /api/admin/support-tickets` - Create ticket
- `PUT /api/admin/support-tickets/{id}` - Update ticket
- `DELETE /api/admin/support-tickets/{id}` - Delete ticket

For detailed admin API documentation, see [ADMIN_API.md](ADMIN_API.md)

## Authentication

Include JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Testing

Run unit and integration tests:
```bash
mvn test
```

## Project Structure

```
src/main/java/com/devlance/devlancebackend/
├── config/          # Security and application configuration
├── controller/      # REST API controllers
├── dto/            # Data Transfer Objects
├── entity/         # JPA entities
├── repository/     # Spring Data JPA repositories
├── security/       # JWT and authentication components
└── service/        # Business logic layer
```

## Security Configuration

- JWT token expiration: 24 hours (configurable in application.properties)
- Password encryption: BCrypt
- CORS enabled for localhost:3000 and localhost:4200
- Session management: Stateless (JWT-based)

## Production Deployment

1. Update JWT secret in application.properties
2. Configure production database credentials
3. Enable HTTPS
4. Update CORS allowed origins
5. Set appropriate logging levels
