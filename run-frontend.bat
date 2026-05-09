@echo off
title OPD Frontend - Angular
echo.
echo =============================================
echo   OPD Frontend Starting (Angular)
echo   URL: http://localhost:4200
echo   API proxied to: http://localhost:8080
echo =============================================
echo.

cd /d %~dp0frontend
npm start

pause
