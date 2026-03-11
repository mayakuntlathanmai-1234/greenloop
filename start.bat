@echo off
echo ================================
echo  GreenLoop Startup Script
echo ================================
echo.
echo Starting GreenLoop server...
echo Make sure MongoDB is running before continuing!
echo.
pause
cd /d "%~dp0"
npm start
