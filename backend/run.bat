@echo off
REM Vault Toolbox Backend Runner
REM This script runs the pre-built JAR file

echo ========================================
echo Vault Toolbox Backend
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

REM Check if JAR exists
if not exist "vault-toolbox-25.1.0.jar" (
    echo ERROR: vault-toolbox-25.1.0.jar not found
    echo.
    echo Building from source...
    call mvn clean package
    if %errorlevel% neq 0 (
        echo ERROR: Build failed
        pause
        exit /b 1
    )
    echo.
    echo Build successful! JAR created in target directory
    echo Copying to current directory...
    copy target\vault-toolbox-25.1.0.jar .
)

echo.
echo Running Vault Toolbox Backend...
echo Arguments: %*
echo.

java -jar vault-toolbox-25.1.0.jar %*

echo.
echo ========================================
echo Execution completed
echo ========================================
pause
