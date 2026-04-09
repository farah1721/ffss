@echo off
echo ========================================
echo UPDATE USER ROLE TO DEVELOPER
echo ========================================
echo.

set /p USER_EMAIL="Enter your email address: "

echo.
echo Connecting to database...
echo.

psql -U postgres -d devlance -c "UPDATE users SET role = 'DEVELOPER' WHERE email = '%USER_EMAIL%';"

echo.
echo Verifying update...
echo.

psql -U postgres -d devlance -c "SELECT id, username, email, role FROM users WHERE email = '%USER_EMAIL%';"

echo.
echo ========================================
echo IMPORTANT: You MUST logout and login again!
echo ========================================
echo.
echo 1. Go to http://localhost:3000
echo 2. Click Logout
echo 3. Login again with same credentials
echo 4. Try applying to a project
echo.
echo Press any key to exit...
pause >nul
