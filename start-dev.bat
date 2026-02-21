@echo off
echo Starting Backend...
start "Backend" cmd /k "cd backend && npm run dev"

echo Starting Frontend...
start "Frontend" cmd /k "cd Frontend && npm run dev"

echo Both servers started!
