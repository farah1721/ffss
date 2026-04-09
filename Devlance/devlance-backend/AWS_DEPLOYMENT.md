# AWS Deployment Guide - Devlance

Complete guide for deploying Devlance backend and frontend to AWS.

## Architecture Overview

- **EC2 Instance**: Spring Boot backend application
- **RDS PostgreSQL**: Database (PostgreSQL 18)
- **S3 + CloudFront**: Frontend static hosting
- **Route 53**: DNS management
- **Certificate Manager**: SSL/TLS certificates
- **Security Groups**: Network security

---

## Prerequisites

- AWS Account with appropriate permissions
- AWS CLI installed and configured
- Domain name (optional, for custom domain)

---

## Part 1: Database Setup (RDS PostgreSQL)

### 1.1 Create RDS PostgreSQL Instance

```bash
aws rds create-db-instance \
  --db-instance-identifier devlance-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --engine-version 18.1 \
  --master-username postgres \
  --master-user-password YOUR_SECURE_PASSWORD \
  --allocated-storage 20 \
  --vpc-security-group-ids sg-xxxxxxxxx \
  --db-name devlance \
  --backup-retention-period 7 \
  --publicly-accessible false
```

### 1.2 Note Database Endpoint

After creation, get the endpoint:
```bash
aws rds describe-db-instances --db-instance-identifier devlance-db
```

Endpoint format: `devlance-db.xxxxxxxxx.us-east-1.rds.amazonaws.com:5432`

---

## Part 2: Backend Deployment (EC2)

### 2.1 Launch EC2 Instance

```bash
aws ec2 run-instances \
  --image-id ami-0c55b159cbfafe1f0 \
  --instance-type t3.small \
  --key-name your-key-pair \
  --security-group-ids sg-xxxxxxxxx \
  --subnet-id subnet-xxxxxxxxx \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=devlance-backend}]'
```

### 2.2 Configure Security Group

Allow inbound traffic:
- Port 22 (SSH) from your IP
- Port 8080 (Backend) from anywhere (0.0.0.0/0)
- Port 443 (HTTPS) from anywhere (0.0.0.0/0)

```bash
aws ec2 authorize-security-group-ingress \
  --group-id sg-xxxxxxxxx \
  --protocol tcp \
  --port 8080 \
  --cidr 0.0.0.0/0
```

### 2.3 Connect to EC2 and Install Dependencies

```bash
ssh -i your-key.pem ec2-user@your-ec2-public-ip

# Update system
sudo yum update -y

# Install Java 17
sudo yum install java-17-amazon-corretto -y

# Verify Java installation
java -version

# Install Git
sudo yum install git -y
```

### 2.4 Deploy Backend Application

```bash
# Clone repository
git clone https://github.com/your-repo/devlance-backend.git
cd devlance-backend

# Update application.properties with RDS endpoint
nano src/main/resources/application.properties
```

Update these values:
```properties
spring.datasource.url=jdbc:postgresql://devlance-db.xxxxxxxxx.us-east-1.rds.amazonaws.com:5432/devlance
spring.datasource.username=postgres
spring.datasource.password=YOUR_SECURE_PASSWORD

# Production JWT secret (generate strong secret)
jwt.secret=YOUR_PRODUCTION_JWT_SECRET_MIN_256_BITS

# CORS - Update with your frontend domain
cors.allowed.origins=https://yourdomain.com,https://www.yourdomain.com
```

```bash
# Build application
./mvnw clean package -DskipTests

# Run application
nohup java -jar target/devlance-backend-0.0.1-SNAPSHOT.jar > app.log 2>&1 &
```

### 2.5 Create Systemd Service (Production)

```bash
sudo nano /etc/systemd/system/devlance.service
```

Add:
```ini
[Unit]
Description=Devlance Backend
After=syslog.target network.target

[Service]
User=ec2-user
ExecStart=/usr/bin/java -jar /home/ec2-user/devlance-backend/target/devlance-backend-0.0.1-SNAPSHOT.jar
SuccessExitStatus=143
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

```bash
# Enable and start service
sudo systemctl daemon-reload
sudo systemctl enable devlance
sudo systemctl start devlance
sudo systemctl status devlance
```

### 2.6 Setup Nginx Reverse Proxy (Optional but Recommended)

```bash
sudo yum install nginx -y

sudo nano /etc/nginx/conf.d/devlance.conf
```

Add:
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo systemctl start nginx
sudo systemctl enable nginx
```

---

## Part 3: Frontend Deployment (S3 + CloudFront)

### 3.1 Build Frontend for Production

On your local machine:

```bash
cd devlance-frontend

# Update API endpoint in .env.production
echo "REACT_APP_API_URL=https://api.yourdomain.com/api" > .env.production

# Build
npm run build
```

### 3.2 Create S3 Bucket

```bash
aws s3 mb s3://devlance-frontend --region us-east-1

# Enable static website hosting
aws s3 website s3://devlance-frontend \
  --index-document index.html \
  --error-document index.html
```

### 3.3 Upload Build Files

```bash
cd build
aws s3 sync . s3://devlance-frontend --acl public-read
```

### 3.4 Create CloudFront Distribution

```bash
aws cloudfront create-distribution \
  --origin-domain-name devlance-frontend.s3.amazonaws.com \
  --default-root-object index.html
```

Or use AWS Console:
1. Go to CloudFront → Create Distribution
2. Origin Domain: Select your S3 bucket
3. Viewer Protocol Policy: Redirect HTTP to HTTPS
4. Default Root Object: index.html
5. Custom Error Response: 404 → /index.html (for React Router)

### 3.5 Configure Custom Domain (Optional)

1. Request SSL Certificate in ACM (us-east-1 region)
2. Add CNAME records in Route 53
3. Update CloudFront distribution with custom domain and certificate

---

## Part 4: Database Migration

### 4.1 Initialize Database Schema

Connect to RDS from EC2:

```bash
psql -h devlance-db.xxxxxxxxx.us-east-1.rds.amazonaws.com -U postgres -d devlance
```

The Spring Boot application will auto-create tables on first run (JPA auto-ddl).

### 4.2 Create Admin User

```sql
INSERT INTO users (username, email, password, role, created_at, updated_at)
VALUES (
  'admin',
  'admin@devlance.com',
  '$2a$10$YOUR_BCRYPT_HASHED_PASSWORD',
  'ADMIN',
  NOW(),
  NOW()
);
```

Generate BCrypt password:
```bash
# Use online tool or Java code
# Password: admin123 → $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
```

---

## Part 5: Environment Variables & Secrets

### 5.1 Backend Environment Variables

Create `/home/ec2-user/devlance-backend/.env`:

```bash
DB_HOST=devlance-db.xxxxxxxxx.us-east-1.rds.amazonaws.com
DB_PORT=5432
DB_NAME=devlance
DB_USER=postgres
DB_PASSWORD=YOUR_SECURE_PASSWORD
JWT_SECRET=YOUR_PRODUCTION_JWT_SECRET_MIN_256_BITS
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

### 5.2 Use AWS Secrets Manager (Recommended)

```bash
aws secretsmanager create-secret \
  --name devlance/db/credentials \
  --secret-string '{"username":"postgres","password":"YOUR_SECURE_PASSWORD"}'

aws secretsmanager create-secret \
  --name devlance/jwt/secret \
  --secret-string '{"secret":"YOUR_JWT_SECRET"}'
```

---

## Part 6: Monitoring & Logging

### 6.1 CloudWatch Logs

Install CloudWatch agent on EC2:

```bash
sudo yum install amazon-cloudwatch-agent -y

# Configure agent
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-config-wizard
```

### 6.2 Application Logs

```bash
# View logs
tail -f /home/ec2-user/devlance-backend/app.log

# Or with systemd
sudo journalctl -u devlance -f
```

---

## Part 7: Security Checklist

- [ ] Change default RDS password
- [ ] Generate strong JWT secret (min 256 bits)
- [ ] Enable RDS encryption at rest
- [ ] Enable S3 bucket encryption
- [ ] Configure Security Groups (least privilege)
- [ ] Enable CloudFront HTTPS only
- [ ] Setup WAF rules (optional)
- [ ] Enable VPC Flow Logs
- [ ] Configure backup retention
- [ ] Setup CloudWatch alarms
- [ ] Enable MFA for AWS root account
- [ ] Use IAM roles instead of access keys

---

## Part 8: Cost Optimization

### Estimated Monthly Costs (us-east-1)

- **EC2 t3.small**: ~$15/month
- **RDS db.t3.micro**: ~$15/month
- **S3 Storage (5GB)**: ~$0.12/month
- **CloudFront (10GB transfer)**: ~$1/month
- **Route 53 (1 hosted zone)**: ~$0.50/month

**Total**: ~$32/month

### Cost Saving Tips

1. Use Reserved Instances for EC2/RDS (save 30-40%)
2. Enable S3 Intelligent-Tiering
3. Use CloudFront caching effectively
4. Stop EC2 instances during non-business hours (dev/staging)
5. Delete old RDS snapshots

---

## Part 9: Backup & Disaster Recovery

### 9.1 RDS Automated Backups

Already configured with 7-day retention. To create manual snapshot:

```bash
aws rds create-db-snapshot \
  --db-instance-identifier devlance-db \
  --db-snapshot-identifier devlance-db-snapshot-$(date +%Y%m%d)
```

### 9.2 Application Backup

```bash
# Backup application files
tar -czf devlance-backend-$(date +%Y%m%d).tar.gz /home/ec2-user/devlance-backend
aws s3 cp devlance-backend-$(date +%Y%m%d).tar.gz s3://devlance-backups/
```

---

## Part 10: CI/CD Pipeline (Optional)

### Using GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to AWS

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Set up JDK 17
        uses: actions/setup-java@v2
        with:
          java-version: '17'
      - name: Build with Maven
        run: mvn clean package -DskipTests
      - name: Deploy to EC2
        uses: appleboy/scp-action@master
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ec2-user
          key: ${{ secrets.EC2_SSH_KEY }}
          source: "target/*.jar"
          target: "/home/ec2-user/devlance-backend/"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install and Build
        run: |
          cd devlance-frontend
          npm install
          npm run build
      - name: Deploy to S3
        run: |
          aws s3 sync devlance-frontend/build s3://devlance-frontend --delete
          aws cloudfront create-invalidation --distribution-id ${{ secrets.CLOUDFRONT_ID }} --paths "/*"
```

---

## Troubleshooting

### Backend not starting
```bash
# Check logs
sudo journalctl -u devlance -n 100

# Check if port is in use
sudo netstat -tulpn | grep 8080

# Check Java process
ps aux | grep java
```

### Database connection issues
```bash
# Test connection from EC2
psql -h devlance-db.xxxxxxxxx.us-east-1.rds.amazonaws.com -U postgres -d devlance

# Check security group rules
aws ec2 describe-security-groups --group-ids sg-xxxxxxxxx
```

### Frontend not loading
```bash
# Check S3 bucket policy
aws s3api get-bucket-policy --bucket devlance-frontend

# Check CloudFront distribution status
aws cloudfront get-distribution --id EXXXXXXXXXXXXX
```

---

## Support & Maintenance

### Regular Tasks

- **Daily**: Monitor CloudWatch metrics
- **Weekly**: Review application logs
- **Monthly**: Update dependencies and security patches
- **Quarterly**: Review and optimize costs

### Health Check Endpoints

- Backend: `https://api.yourdomain.com/actuator/health`
- Frontend: `https://yourdomain.com`

---

## Contact

For deployment support: devops@devlance.com
