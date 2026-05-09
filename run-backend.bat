@echo off
title OPD Backend - Spring Boot
echo.
echo =============================================
echo   OPD Backend Starting (Spring Boot)
echo   URL: http://localhost:8080
echo =============================================
echo.

:: Set JAVA_HOME to Eclipse Adoptium JDK 17
set JAVA_HOME=C:\Users\palmi\AppData\Local\Programs\Eclipse Adoptium\jdk-17.0.10.7-hotspot

:: Add Maven to PATH for this session
set PATH=%PATH%;C:\maven-install\apache-maven-3.9.15\bin

:: Verify
echo Java Home : %JAVA_HOME%
echo Maven     : C:\maven-install\apache-maven-3.9.15\bin\mvn.cmd
echo.

:: Run Spring Boot
"C:\maven-install\apache-maven-3.9.15\bin\mvn.cmd" spring-boot:run

pause
