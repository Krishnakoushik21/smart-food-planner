@echo off
echo Starting Smart Food Planner...

start "Backend Server" cmd /k "cd backend && npm start"
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo Servers started!
echo Backend running on http://localhost:5000
echo Frontend running on http://localhost:5173
echo.
echo Press any key to close this launcher (servers will keep running)...
pause >nul
