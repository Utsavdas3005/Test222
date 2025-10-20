@echo off
REM Vault Toolbox Backend Build Script
REM This script builds the backend using Maven

echo ========================================
echo Building Vault Toolbox Backend
echo ========================================
echo.

REM Check if Maven is installed
mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Maven is not installed or not in PATH
    echo Please install Maven 3.6 or higher
    echo Download from: https://maven.apache.org/download.cgi
    pause
    exit /b 1
)

echo Maven is installed:
mvn -version
echo.

REM Check if Java is installed
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Java is not installed or not in PATH
    echo Please install Java 17 or higher
    echo Download from: https://adoptium.net/
    pause
    exit /b 1
)

echo Java is installed:
java -version
echo.

echo Starting Maven build...
echo.

REM Clean and build
call mvn clean package

if %errorlevel% neq 0 (
    echo.
    echo ========================================
    echo BUILD FAILED
    echo ========================================
    pause
    exit /b 1
)

echo.
echo ========================================
echo BUILD SUCCESSFUL
echo ========================================
echo.
echo JAR file created: target\vault-toolbox-25.1.0.jar
echo.
echo To run the application:
echo   java -jar target\vault-toolbox-25.1.0.jar [arguments]
echo.
echo Or use the run.bat script:
echo   run.bat [arguments]
echo.
pause
