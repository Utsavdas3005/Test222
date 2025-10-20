@echo off
REM Example: Count all objects in a Vault
REM Edit the values below with your Vault credentials

echo ========================================
echo Vault Toolbox - Count Objects Example
echo ========================================
echo.

REM ===== EDIT THESE VALUES =====
set VAULT_DNS=mycompany.veevavault.com
set USERNAME=myuser@company.com
set PASSWORD=mypassword
REM =============================

echo Vault DNS: %VAULT_DNS%
echo Username: %USERNAME%
echo Action: COUNT
echo Data Type: OBJECTS
echo.

java -jar vault-toolbox-25.1.0.jar ^
  -action COUNT ^
  -datatype OBJECTS ^
  -vaultdns %VAULT_DNS% ^
  -username %USERNAME% ^
  -password %PASSWORD%

echo.
echo ========================================
echo Done!
echo ========================================
pause
