# Production Deployment Checklist

## 🔐 Security Configuration

### 1. JWT Secret
- [ ] Generate strong JWT secret (minimum 256 bits)
- [ ] Update `jwt.secret` in `application.properties`
```properties
jwt.secret=your-production-secret-key-min-256-bits-change-this
```

### 2. Database Security
- [ ] Change database password from default
- [ ] Use environment variables for credentials
- [ ] Enable SSL for database connections
```properties
spring.datasource.url=jdbc:postgresql://your-db-host:5432/devlance?ssl=true
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

### 3. Admin Credentials
- [ ] Change default admin password immediately after first login
- [ ] Use strong password (min 12 characters, mixed case, numbers, symbols)
- [ ] Enable 2FA (if implemented)

### 4. CORS Configuration
- [ ] Update allowed origins in `SecurityConfig.java`
```java
configuration.setAllowedOrigins(Arrays.asList(
    "https://yourdomain.com",
    "https://admin.yourdomain.com"
));
```

### 5. HTTPS/SSL
- [ ] Obtain SSL certificate
- [ ] Configure HTTPS in application server
- [ ] Force HTTPS redirect
- [ ] Update all API URLs to use HTTPS

## 🗄️ Database Configuration

### 1. Production Database Setup
```sql
-- Create production database
CREATE DATABASE devlance_prod;

-- Create dedicated user
CREATE USER devlance_user WITH ENCRYPTED PASSWORD 'strong_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE devlance_prod TO devlance_user;
```

### 2. Database Migration
- [ ] Backup existing data
- [ ] Run schema migrations
- [ ] Verify data integrity
- [ ] Test rollback procedure

### 3. Connection Pooling
```properties
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=30000
```

## 🚀 Application Configuration

### 1. Environment Variables
Create `.env` or use system environment variables:
```bash
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=devlance_prod
DB_USERNAME=devlance_user
DB_PASSWORD=strong_password
JWT_SECRET=your-production-jwt-secret
JWT_EXPIRATION=86400000
SERVER_PORT=8080
```

### 2. Application Properties
Update `application.properties` for production:
```properties
# Server Configuration
server.port=${SERVER_PORT:8080}
server.error.include-message=never
server.error.include-stacktrace=never

# Database Configuration
spring.datasource.url=jdbc:postgresql://${DB_HOST}:${DB_PORT}/${DB_NAME}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

# JPA Configuration
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false

# JWT Configuration
jwt.secret=${JWT_SECRET}
jwt.expiration=${JWT_EXPIRATION}

# Logging
logging.level.root=WARN
logging.level.com.devlance=INFO
logging.file.name=logs/devlance.log
```

### 3. Logging Configuration
Create `logback-spring.xml`:
```xml
<configuration>
    <appender name="FILE" class="ch.qos.logback.core.rolling.RollingFileAppender">
        <file>logs/devlance.log</file>
        <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
            <fileNamePattern>logs/devlance.%d{yyyy-MM-dd}.log</fileNamePattern>
            <maxHistory>30</maxHistory>
        </rollingPolicy>
        <encoder>
            <pattern>%d{HH:mm:ss.SSS} [%thread] %-5level %logger{36} - %msg%n</pattern>
        </encoder>
    </appender>
    
    <root level="INFO">
        <appender-ref ref="FILE" />
    </root>
</configuration>
```

## 📦 Build & Deployment

### 1. Maven Build
```bash
# Clean and build
mvn clean package -DskipTests

# Build with tests
mvn clean package

# Create executable JAR
mvn clean install
```

### 2. Docker Deployment (Optional)
Create `Dockerfile`:
```dockerfile
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY target/devlance-backend-*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Create `docker-compose.yml`:
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:18
    environment:
      POSTGRES_DB: devlance_prod
      POSTGRES_USER: devlance_user
      POSTGRES_PASSWORD: strong_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
  
  backend:
    build: .
    ports:
      - "8080:8080"
    environment:
      DB_HOST: postgres
      DB_PORT: 5432
      DB_NAME: devlance_prod
      DB_USERNAME: devlance_user
      DB_PASSWORD: strong_password
      JWT_SECRET: your-production-jwt-secret
    depends_on:
      - postgres

volumes:
  postgres_data:
```

### 3. Traditional Server Deployment
```bash
# Copy JAR to server
scp target/devlance-backend-*.jar user@server:/opt/devlance/

# Create systemd service
sudo nano /etc/systemd/system/devlance.service
```

Service file content:
```ini
[Unit]
Description=DevLance Backend
After=network.target

[Service]
Type=simple
User=devlance
WorkingDirectory=/opt/devlance
ExecStart=/usr/bin/java -jar /opt/devlance/devlance-backend.jar
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Start service:
```bash
sudo systemctl daemon-reload
sudo systemctl enable devlance
sudo systemctl start devlance
sudo systemctl status devlance
```

## 🔍 Monitoring & Maintenance

### 1. Health Check Endpoint
Add to `application.properties`:
```properties
management.endpoints.web.exposure.include=health,info
management.endpoint.health.show-details=always
```

### 2. Application Monitoring
- [ ] Set up application monitoring (e.g., Prometheus, Grafana)
- [ ] Configure alerts for errors and downtime
- [ ] Monitor database performance
- [ ] Track API response times

### 3. Log Monitoring
- [ ] Set up centralized logging (e.g., ELK stack)
- [ ] Configure log rotation
- [ ] Monitor error logs
- [ ] Set up alerts for critical errors

### 4. Database Backups
```bash
# Daily backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U devlance_user devlance_prod > /backups/devlance_$DATE.sql
# Keep only last 30 days
find /backups -name "devlance_*.sql" -mtime +30 -delete
```

Add to crontab:
```bash
0 2 * * * /opt/devlance/backup.sh
```

## 🧪 Pre-Deployment Testing

### 1. API Testing
- [ ] Test all authentication endpoints
- [ ] Test all admin endpoints with valid token
- [ ] Test authorization (non-admin access blocked)
- [ ] Test error handling
- [ ] Load test critical endpoints

### 2. Security Testing
- [ ] Test JWT token expiration
- [ ] Test invalid token handling
- [ ] Test SQL injection prevention
- [ ] Test XSS prevention
- [ ] Test CORS configuration

### 3. Database Testing
- [ ] Test all CRUD operations
- [ ] Test transaction rollback
- [ ] Test connection pool limits
- [ ] Verify data integrity constraints

## 📊 Performance Optimization

### 1. Database Optimization
```sql
-- Create indexes for frequently queried columns
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_activity_logs_created_at ON activity_logs(created_at);
```

### 2. Application Optimization
- [ ] Enable response compression
```properties
server.compression.enabled=true
server.compression.mime-types=application/json,application/xml,text/html,text/xml,text/plain
```

- [ ] Configure caching for static data
- [ ] Optimize database queries
- [ ] Use pagination for large datasets

## 🔄 Post-Deployment

### 1. Immediate Actions
- [ ] Verify application is running
- [ ] Test login functionality
- [ ] Test admin dashboard access
- [ ] Check database connectivity
- [ ] Verify HTTPS is working
- [ ] Test CORS from frontend

### 2. Create Admin User
```bash
# Method 1: Run SQL script
psql -U devlance_user -d devlance_prod -f init_admin_data.sql

# Method 2: API + Database update
curl -X POST https://api.yourdomain.com/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@yourdomain.com","password":"StrongPassword123!"}'

psql -U devlance_user -d devlance_prod -c \
  "UPDATE users SET role = 'ADMIN' WHERE email = 'admin@yourdomain.com';"
```

### 3. Monitoring Setup
- [ ] Configure uptime monitoring
- [ ] Set up error alerting
- [ ] Configure performance monitoring
- [ ] Set up log aggregation

### 4. Documentation
- [ ] Document deployment process
- [ ] Document rollback procedure
- [ ] Document backup/restore process
- [ ] Update API documentation with production URLs

## 🚨 Rollback Plan

### 1. Application Rollback
```bash
# Stop current version
sudo systemctl stop devlance

# Restore previous version
cp /opt/devlance/backup/devlance-backend-previous.jar /opt/devlance/devlance-backend.jar

# Start application
sudo systemctl start devlance
```

### 2. Database Rollback
```bash
# Restore from backup
psql -U devlance_user -d devlance_prod < /backups/devlance_YYYYMMDD.sql
```

## 📝 Final Checklist

### Security
- [ ] JWT secret changed
- [ ] Database password changed
- [ ] Admin password changed
- [ ] HTTPS enabled
- [ ] CORS configured
- [ ] Error messages sanitized

### Configuration
- [ ] Environment variables set
- [ ] Database connection verified
- [ ] Logging configured
- [ ] Monitoring enabled

### Testing
- [ ] All endpoints tested
- [ ] Authentication working
- [ ] Authorization working
- [ ] Error handling verified

### Deployment
- [ ] Application deployed
- [ ] Database migrated
- [ ] Admin user created
- [ ] Backups configured
- [ ] Monitoring active

### Documentation
- [ ] Deployment documented
- [ ] API documentation updated
- [ ] Rollback procedure documented
- [ ] Team trained

## 🆘 Troubleshooting

### Application Won't Start
1. Check logs: `tail -f logs/devlance.log`
2. Verify database connection
3. Check environment variables
4. Verify port availability

### Database Connection Issues
1. Verify database is running
2. Check credentials
3. Verify network connectivity
4. Check firewall rules

### Authentication Issues
1. Verify JWT secret is set
2. Check token expiration
3. Verify user role in database
4. Check CORS configuration

### Performance Issues
1. Check database query performance
2. Monitor connection pool
3. Check memory usage
4. Review application logs

## 📞 Support Contacts

- Database Admin: [contact]
- DevOps Team: [contact]
- Security Team: [contact]
- Development Team: [contact]

## 🎯 Success Criteria

- [ ] Application accessible via HTTPS
- [ ] Admin can login successfully
- [ ] Dashboard displays correct statistics
- [ ] All CRUD operations working
- [ ] No errors in logs
- [ ] Response times < 500ms
- [ ] Uptime > 99.9%
- [ ] Backups running daily
- [ ] Monitoring alerts configured

---

**Deployment Date:** _____________
**Deployed By:** _____________
**Verified By:** _____________
**Sign-off:** _____________
