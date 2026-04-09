# Quick Start Guide

## Prerequisites Check
```bash
java -version    # Should show Java 17
psql --version   # Should show PostgreSQL 18
mvn -version     # Should show Maven 3.6+
```

## 1. Database Setup (5 minutes)

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE devlance;

# Exit
\q
```

## 2. Configure Application (2 minutes)

Edit `src/main/resources/application.properties`:
```properties
spring.datasource.password=YOUR_POSTGRES_PASSWORD
jwt.secret=YOUR_SECRET_KEY_MIN_256_BITS
```

## 3. Build & Run (3 minutes)

```bash
# Build
mvn clean install

# Run
mvn spring-boot:run
```

Application starts at: **http://localhost:8080**

## 4. Test the API (5 minutes)

### Create First User
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@devlance.com",
    "password": "admin123"
  }'
```

**Save the token from response!**

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### Create Blog Post (Replace YOUR_TOKEN)
```bash
curl -X POST http://localhost:8080/api/blog-posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "My First Post",
    "content": "Hello World!",
    "author": "Admin"
  }'
```

### Get All Blog Posts
```bash
curl http://localhost:8080/api/blog-posts
```

## 5. Make User Admin (Database)

```bash
# Connect to database
psql -U postgres -d devlance

# Update user role
UPDATE users SET role = 'ADMIN' WHERE username = 'admin';

# Exit
\q
```

## Common Issues

### Port 8080 already in use
```bash
# Change port in application.properties
server.port=8081
```

### Database connection failed
- Check PostgreSQL is running: `sudo systemctl status postgresql`
- Verify credentials in application.properties
- Ensure database 'devlance' exists

### JWT token errors
- Ensure jwt.secret is at least 256 bits (32 characters)
- Check token is included in Authorization header

## API Testing Tools

### Using Postman
1. Import collection from API_DOCUMENTATION.md
2. Set base URL: http://localhost:8080
3. Add Authorization header: Bearer {token}

### Using cURL
See API_DOCUMENTATION.md for all endpoints

### Using Browser
- GET endpoints work directly in browser
- For POST/PUT/DELETE, use Postman or cURL

## Next Steps

1. ✅ Test all authentication endpoints
2. ✅ Create admin user and test admin endpoints
3. ✅ Test CRUD operations for all entities
4. ✅ Integrate with frontend application
5. ✅ Configure email service for password reset
6. ✅ Deploy to production

## Useful Commands

```bash
# Run tests
mvn test

# Build without tests
mvn clean package -DskipTests

# Run with specific profile
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# Check application health
curl http://localhost:8080/actuator/health
```

## Project Structure Overview

```
devlance-backend/
├── src/main/java/           # Application code
│   └── com/devlance/devlancebackend/
│       ├── config/          # Security & configuration
│       ├── controller/      # REST endpoints
│       ├── dto/            # Request/Response objects
│       ├── entity/         # Database models
│       ├── repository/     # Data access
│       ├── security/       # JWT & authentication
│       └── service/        # Business logic
├── src/main/resources/      # Configuration files
├── src/test/java/          # Unit tests
├── pom.xml                 # Maven dependencies
├── README.md               # Full documentation
├── API_DOCUMENTATION.md    # API reference
└── IMPLEMENTATION_SUMMARY.md # Implementation details
```

## Support

For detailed information:
- **Setup**: See README.md
- **API Reference**: See API_DOCUMENTATION.md
- **Implementation**: See IMPLEMENTATION_SUMMARY.md

---

**Total Setup Time**: ~15 minutes

**Status**: Ready for development! 🚀
