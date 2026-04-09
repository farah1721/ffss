@echo off
echo ========================================
echo Checking Admin User Password
echo ========================================
echo.

echo Current admin user details (including password hash):
"C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d devlance -c "SELECT id, username, email, password, role FROM users WHERE email = 'admin@devlance.com';"

echo.
echo ========================================
echo The password hash above should start with $2a$ or $2b$
echo If it looks wrong, we'll fix it now.
echo ========================================
echo.
pause

echo.
echo Deleting current admin user...
"C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d devlance -c "DELETE FROM users WHERE email = 'admin@devlance.com';"

echo.
echo ========================================
echo Make sure Spring Boot is running!
echo Press Ctrl+C to cancel if it's not running.
echo ========================================
pause

echo.
echo Creating admin user via signup API...
curl -v -X POST http://localhost:8080/api/auth/signup -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"email\":\"admin@devlance.com\",\"password\":\"Admin@123\"}"

echo.
echo.
echo Waiting 2 seconds...
timeout /t 2 /nobreak > nul

echo.
echo Updating role to ADMIN...
"C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d devlance -c "UPDATE users SET role = 'ADMIN' WHERE email = 'admin@devlance.com';"

echo.
echo ========================================
echo Verification - New Password Hash
echo ========================================
"C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d devlance -c "SELECT id, username, email, LEFT(password, 20) as password_start, role FROM users WHERE email = 'admin@devlance.com';"

echo.
echo ========================================
echo Testing Login with Username
echo ========================================
curl -X POST http://localhost:8080/api/auth/login -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"Admin@123\"}"

echo.
echo.
echo ========================================
echo Testing Login with Email
echo ========================================
curl -X POST http://localhost:8080/api/auth/login -H "Content-Type: application/json" -d "{\"username\":\"admin@devlance.com\",\"password\":\"Admin@123\"}"

echo.
echo.
echo ========================================
echo If you see a token above, login is working!
echo If not, check the Spring Boot console for errors.
echo ========================================
echo.
pause
