@echo off
REM Vault Toolbox Backend HTTP Server Startup Script

echo ========================================
echo Vault Toolbox Backend HTTP Server
echo ========================================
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

REM Set default port
set PORT=8080

REM Allow port to be passed as argument
if not "%1"=="" set PORT=%1

echo Starting HTTP server on port %PORT%...
echo.
echo The server will handle requests from the frontend
echo API Endpoint: http://localhost:%PORT%/api
echo Health Check: http://localhost:%PORT%/health
echo.
echo Configure your frontend .env file:
echo   DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:%PORT%/api
echo.
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

REM Run the HTTP server
java -cp vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper %PORT%

if %errorlevel% neq 0 (
    echo.
    echo ========================================
    echo ERROR: Server failed to start
    echo ========================================
    echo.
    echo Possible reasons:
    echo   1. Port %PORT% is already in use
    echo   2. JAR file not found or corrupted
    echo   3. Missing dependencies
    echo.
    echo Try a different port: start-server.bat 8081
    echo.
    pause
    exit /b 1
)
