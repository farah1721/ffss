# API Documentation

## Base URL
```
http://localhost:8080
```

## Authentication Endpoints

### 1. Sign Up
**POST** `/api/auth/signup`

Request:
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "john_doe",
  "email": "john@example.com",
  "role": "USER"
}
```

### 2. Login
**POST** `/api/auth/login`

Request:
```json
{
  "username": "john_doe",
  "password": "securePassword123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "john_doe",
  "email": "john@example.com",
  "role": "USER"
}
```

### 3. Forgot Password
**POST** `/api/auth/forgot-password`

Request:
```json
{
  "email": "john@example.com"
}
```

Response:
```json
"Password reset email sent"
```

### 4. Reset Password
**POST** `/api/auth/reset-password`

Request:
```json
{
  "token": "reset-token-uuid",
  "newPassword": "newSecurePassword123"
}
```

Response:
```json
"Password reset successful"
```

## Blog Posts Endpoints

### Get All Blog Posts (Public)
**GET** `/api/blog-posts`

Response:
```json
[
  {
    "id": 1,
    "title": "Getting Started with Spring Boot",
    "content": "Spring Boot makes it easy...",
    "author": "John Doe",
    "imageUrl": "https://example.com/image.jpg",
    "tags": "spring,java,backend",
    "createdAt": "2024-03-14T10:00:00",
    "updatedAt": "2024-03-14T10:00:00"
  }
]
```

### Get Blog Post by ID (Public)
**GET** `/api/blog-posts/{id}`

### Create Blog Post (Admin Only)
**POST** `/api/blog-posts`

Headers:
```
Authorization: Bearer {jwt_token}
```

Request:
```json
{
  "title": "New Blog Post",
  "content": "This is the content...",
  "author": "Jane Smith",
  "imageUrl": "https://example.com/image.jpg",
  "tags": "tutorial,guide"
}
```

### Update Blog Post (Admin Only)
**PUT** `/api/blog-posts/{id}`

Headers:
```
Authorization: Bearer {jwt_token}
```

### Delete Blog Post (Admin Only)
**DELETE** `/api/blog-posts/{id}`

Headers:
```
Authorization: Bearer {jwt_token}
```

## Projects Endpoints

### Get All Projects (Public)
**GET** `/api/projects`

Response:
```json
[
  {
    "id": 1,
    "title": "E-commerce Platform",
    "description": "Full-stack e-commerce solution",
    "imageUrl": "https://example.com/project.jpg",
    "projectUrl": "https://github.com/user/project",
    "technologies": "React,Node.js,MongoDB",
    "createdAt": "2024-03-14T10:00:00",
    "updatedAt": "2024-03-14T10:00:00"
  }
]
```

### Get Project by ID (Public)
**GET** `/api/projects/{id}`

### Create Project (Admin Only)
**POST** `/api/projects`

Headers:
```
Authorization: Bearer {jwt_token}
```

Request:
```json
{
  "title": "New Project",
  "description": "Project description",
  "imageUrl": "https://example.com/image.jpg",
  "projectUrl": "https://github.com/user/project",
  "technologies": "Java,Spring Boot,PostgreSQL"
}
```

### Update Project (Admin Only)
**PUT** `/api/projects/{id}`

### Delete Project (Admin Only)
**DELETE** `/api/projects/{id}`

## Contact Messages Endpoints

### Submit Contact Message (Public)
**POST** `/api/contact`

Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry",
  "message": "I would like to know more about..."
}
```

### Get All Contact Messages (Admin Only)
**GET** `/api/contact`

Headers:
```
Authorization: Bearer {jwt_token}
```

### Get Contact Message by ID (Admin Only)
**GET** `/api/contact/{id}`

### Update Contact Message (Admin Only)
**PUT** `/api/contact/{id}`

Request:
```json
{
  "isRead": true
}
```

### Delete Contact Message (Admin Only)
**DELETE** `/api/contact/{id}`

## Chat Leads Endpoints

### Submit Chat Lead (Public)
**POST** `/api/chat-leads`

Request:
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1234567890",
  "message": "I'm interested in your services",
  "status": "NEW"
}
```

### Get All Chat Leads (Admin Only)
**GET** `/api/chat-leads`

Headers:
```
Authorization: Bearer {jwt_token}
```

### Get Chat Lead by ID (Admin Only)
**GET** `/api/chat-leads/{id}`

### Update Chat Lead (Admin Only)
**PUT** `/api/chat-leads/{id}`

Request:
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1234567890",
  "message": "I'm interested in your services",
  "status": "CONTACTED"
}
```

### Delete Chat Lead (Admin Only)
**DELETE** `/api/chat-leads/{id}`

## Users Management (Admin Only)

### Get All Users
**GET** `/api/admin/users`

Headers:
```
Authorization: Bearer {jwt_token}
```

### Get User by ID
**GET** `/api/admin/users/{id}`

### Delete User
**DELETE** `/api/admin/users/{id}`

## Error Responses

### 400 Bad Request
```json
{
  "error": "Username already exists"
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid username or password"
}
```

### 404 Not Found
```json
{
  "error": "User not found"
}
```

### Validation Errors
```json
{
  "username": "must not be blank",
  "email": "must be a well-formed email address",
  "password": "size must be between 6 and 100"
}
```

## Testing with cURL

### Sign Up
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'
```

### Get Blog Posts
```bash
curl http://localhost:8080/api/blog-posts
```

### Create Blog Post (with JWT)
```bash
curl -X POST http://localhost:8080/api/blog-posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"title":"New Post","content":"Content here","author":"Admin"}'
```
