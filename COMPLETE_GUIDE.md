# Vault Toolbox - Complete User Guide

## Table of Contents

1. [Introduction](#introduction)
2. [System Requirements](#system-requirements)
3. [Installation & Setup](#installation--setup)
4. [Running as Chrome Extension](#running-as-chrome-extension)
5. [Running as Standalone Web App](#running-as-standalone-web-app)
6. [Running with Backend Server](#running-with-backend-server)
7. [Using the Application](#using-the-application)
8. [Features Guide](#features-guide)
9. [Backend CLI Usage](#backend-cli-usage)
10. [Troubleshooting](#troubleshooting)
11. [FAQ](#faq)

---

## Introduction

Vault Toolbox is a comprehensive tool for Veeva Vault administrators and developers. It provides:

- **Component Editor**: Edit MDL components with syntax highlighting
- **VQL Editor**: Execute VQL queries and export results
- **Vault Data Tools**: Count and delete objects/documents
- **API Integration**: Direct access to Vault REST APIs

**Deployment Options:**
- Chrome Extension (recommended for production)
- Standalone Web Application (for development/testing)
- Backend Server (for Data Tools functionality)

---

## System Requirements

### Frontend Requirements

- **Node.js**: 14.x or higher
- **npm**: 6.x or higher
- **Browser**: Chrome, Edge, Firefox, or any modern browser
- **Operating System**: Windows, macOS, or Linux

### Backend Requirements

- **Java**: 17 or higher (JDK)
- **Maven**: 3.6 or higher (for building from source)
- **Operating System**: Windows, macOS, or Linux

### Vault Requirements

- **Veeva Vault Account** with appropriate permissions:
  - Application > API > Access API
  - Application > API > Metadata API (for Component Editor)
  - Application > File Staging > Access (for Data Tools)

---

## Installation & Setup

### Step 1: Clone or Download the Repository

```bash
git clone https://github.com/veeva/Vault-Toolbox.git
cd Vault-Toolbox
```

Or download and extract the ZIP file.

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
```

This will install all required Node.js packages.

### Step 3: Verify Java Installation (Optional - for Backend)

```bash
java -version
```

Should show Java 17 or higher.

---

## Running as Chrome Extension

### Build the Extension

```bash
cd frontend
npm run build
```

This creates the extension in the `frontend/dist` folder.

### Load in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **Load unpacked**
4. Select the `frontend/dist` folder
5. The Vault Toolbox icon should appear in your extensions

### Using the Extension

1. Navigate to any Veeva Vault in your browser
2. Click the Vault Toolbox extension icon
3. The extension will auto-detect your Vault DNS
4. Log in using your credentials or session ID
5. Start using the tools

### Extension Features

- ✅ Auto-detects Vault DNS from current tab
- ✅ Stores session in Chrome cookies
- ✅ Works with SSO (using session ID)
- ✅ No CORS issues
- ✅ Full access to all features

---

## Running as Standalone Web App

### Step 1: Configure Environment

Edit `frontend/.env`:

```bash
DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8080/api
```

### Step 2: Start Development Server

```bash
cd frontend
npm start
```

The app will automatically open at `http://localhost:3000`

### Step 3: Log In

1. Enter your **Vault DNS** (e.g., `mycompany.veevavault.com`)
2. Choose authentication method:
   - **Username & Password**: Enter credentials
   - **Session ID**: Paste active session ID
3. Click **Login**

### Standalone Mode Features

**Works without backend:**
- ✅ Login/Authentication
- ✅ Component Editor (MDL)
- ✅ VQL Editor
- ✅ All direct Vault API calls

**Requires backend:**
- ⚠️ Vault Data Tools (Count/Delete operations)

### Standalone Mode Limitations

- ⚠️ May encounter CORS issues with some Vault instances
- ⚠️ Session stored in localStorage (not cookies)
- ⚠️ Vault DNS must be entered manually each time

### CORS Workaround (Development Only)

If you encounter CORS errors, run Chrome with security disabled:

**Windows:**
```bash
chrome.exe --disable-web-security --user-data-dir="C:/temp/chrome-dev"
```

**macOS:**
```bash
open -na "Google Chrome" --args --disable-web-security --user-data-dir="/tmp/chrome-dev"
```

**Linux:**
```bash
google-chrome --disable-web-security --user-data-dir="/tmp/chrome-dev"
```

⚠️ **Warning**: Only use this for development. Never browse the internet with security disabled.

---

## Running with Backend Server

The backend enables **Vault Data Tools** functionality.

### Option 1: Use Pre-built JAR (Quick Start)

The backend has a pre-built JAR, but you need to rebuild it to include the HTTP server:

```bash
cd backend
mvn clean package
java -cp target/vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper
```

### Option 2: Use Startup Script (Windows)

```bash
cd backend
start-server.bat
```

### Option 3: Custom Port

```bash
java -cp target/vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper 8081
```

Then update `frontend/.env`:
```
DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8081/api
```

### Verify Backend is Running

Open in browser or use curl:
```bash
curl http://localhost:8080/health
```

Expected response:
```json
{"status":"OK","service":"Vault Toolbox Backend"}
```

### Full-Stack Setup

1. **Terminal 1 - Start Backend:**
   ```bash
   cd backend
   mvn clean package
   java -cp target/vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper
   ```

2. **Terminal 2 - Start Frontend:**
   ```bash
   cd frontend
   npm start
   ```

3. **Browser:**
   - Open `http://localhost:3000`
   - Log in to Vault
   - All features including Data Tools are now available

---

## Using the Application

### Login Screen

#### Method 1: Username & Password

1. Enter **Vault DNS**: `mycompany.veevavault.com`
2. Enter **Username**: `user@company.com`
3. Enter **Password**: `your-password`
4. Click **Login**

#### Method 2: Session ID (for SSO)

1. Enter **Vault DNS**: `mycompany.veevavault.com`
2. Get your session ID:
   - Log into Vault in browser
   - Open DevTools (F12)
   - Go to Application → Cookies
   - Copy the session cookie value
3. Paste **Session ID** in the field
4. Click **Login**

#### Saved Environments

- Save up to 100 Vault environments
- Set a default environment
- Quick-switch between environments

### Main Interface

After login, you'll see:

- **Top Bar**: Vault name, API version, last API call info
- **Left Sidebar**: Tool selection menu
- **Main Area**: Active tool interface
- **Settings**: Dark mode toggle, logout

---

## Features Guide

### 1. Component Editor

**Purpose**: View and edit Vault MDL components

#### Getting a Component

1. Select **Component Editor** from menu
2. In the search box, enter: `ComponentType.ComponentName`
   - Example: `Object.product__v`
   - Example: `Picklist.status__v`
3. Click **Get** or press Enter
4. Component MDL appears in the editor

#### Using the Component Directory

1. Expand component types in the right panel
2. Click any component to load it
3. Components are organized by type:
   - Object
   - Picklist
   - Document Type
   - Lifecycle
   - Workflow
   - etc.

#### Editing Components (Non-Production Only)

1. Load a component
2. Make changes in the Monaco Editor
3. Click **Send** to update Vault
4. ⚠️ Only works in non-production environments

#### Editor Features

- **Syntax Highlighting**: MDL-specific syntax
- **Sticky Scroll**: Headers stay visible
- **Zoom**: Ctrl/Cmd + Mouse Wheel
- **Command Palette**: Press F1
- **Find/Replace**: Ctrl/Cmd + F
- **Multi-cursor**: Alt + Click

### 2. VQL Editor

**Purpose**: Execute VQL queries and export results

#### Running a Query

1. Select **VQL Editor** from menu
2. Enter your VQL query:
   ```sql
   SELECT id, name__v, status__v 
   FROM product__v 
   WHERE status__v = 'active__v'
   ```
3. Click **Run Query**
4. Results appear in table or JSON format

#### Viewing Results

**Table View:**
- Sortable columns
- Pagination controls
- Copy individual cells

**JSON View:**
- Raw API response
- Formatted JSON
- Copy entire response

#### Exporting Results

1. Click **Download CSV**
2. All pages are downloaded (not just current page)
3. File saved as `query_results.csv`

#### Pagination

- Use **Next Page** / **Previous Page** buttons
- Automatic pagination using Vault API
- Page size controlled by PAGESIZE parameter

#### Query Tips

```sql
-- Limit results
SELECT id, name__v FROM product__v LIMIT 100

-- Custom page size
SELECT id, name__v FROM product__v PAGESIZE 50

-- Order results
SELECT id, name__v FROM product__v ORDER BY name__v ASC

-- Join objects
SELECT id, name__v, owner__v.name__v 
FROM product__v
```

### 3. Vault Data Tools

**Purpose**: Count or delete objects and documents in bulk

⚠️ **Requires backend server to be running**

#### Count Operations

**Count All Objects:**
1. Select **Vault Data Tools**
2. Choose **Data Type**: Objects
3. Click **Count Data**
4. Wait for job to complete
5. Results appear in table

**Count Specific Objects:**
1. Select specific object types from dropdown
2. Click **Count Data**
3. View results per object type

**Count Documents:**
1. Choose **Data Type**: Documents
2. Select document types (optional)
3. Click **Count Data**

#### Delete Operations (Non-Production Only)

⚠️ **WARNING**: Deletions cannot be undone!

1. Ensure you're in a **non-production** environment
2. Select **Data Type**: Objects or Documents
3. Choose specific types (optional)
4. Click **Delete Data**
5. Confirm the operation
6. Wait for job to complete
7. Results posted to File Staging Server

#### Viewing Results

- Results appear in the results table
- Detailed logs in Vault File Staging Server
- Access via: Admin > Operations > File Staging

#### Exclude Options

When counting/deleting objects, you can exclude:
- **System Objects**: Built-in Vault objects
- **Standard Objects**: Veeva standard objects
- **Custom Objects**: Your custom objects
- **Application Objects**: Application-specific objects

### 4. API Info Panel

Displays:
- **Vault Name**: Link to current Vault
- **API Version**: Currently selected version
- **Last API Call**: Status, time, response size

#### Changing API Version

1. Click the API version link
2. Select from available versions
3. All subsequent calls use new version

---

## Backend CLI Usage

The backend can also run as a command-line tool.

### Basic Syntax

```bash
java -jar vault-toolbox-25.1.0.jar -key value -key value ...
```

### Required Arguments

| Argument | Description | Example |
|----------|-------------|---------|
| `-action` | COUNT or DELETE | `-action COUNT` |
| `-datatype` | ALL, OBJECTS, or DOCUMENTS | `-datatype OBJECTS` |
| `-vaultdns` | Vault DNS | `-vaultdns mycompany.veevavault.com` |

### Authentication (Choose One)

**Username & Password:**
```bash
-username user@company.com -password mypassword
```

**Session ID:**
```bash
-sessionid ABC123XYZ
```

### Optional Arguments

| Argument | Description | Example |
|----------|-------------|---------|
| `-exclude` | Exclude object types | `-exclude SYSTEM` |
| `-input` | Input file path | `-input C:\objects.csv` |
| `-readonly` | Read-only mode | `-readonly true` |

### Examples

**Count all objects:**
```bash
java -jar vault-toolbox-25.1.0.jar ^
  -action COUNT ^
  -datatype OBJECTS ^
  -vaultdns mycompany.veevavault.com ^
  -username user@company.com ^
  -password mypassword
```

**Count documents:**
```bash
java -jar vault-toolbox-25.1.0.jar ^
  -action COUNT ^
  -datatype DOCUMENTS ^
  -vaultdns mycompany.veevavault.com ^
  -sessionid ABC123XYZ
```

**Count with exclusions:**
```bash
java -jar vault-toolbox-25.1.0.jar ^
  -action COUNT ^
  -datatype OBJECTS ^
  -exclude SYSTEM ^
  -vaultdns mycompany.veevavault.com ^
  -username user@company.com ^
  -password mypassword
```

**Delete objects (non-production):**
```bash
java -jar vault-toolbox-25.1.0.jar ^
  -action DELETE ^
  -datatype OBJECTS ^
  -vaultdns sandbox.veevavault.com ^
  -username user@company.com ^
  -password mypassword
```

### PowerShell Syntax

In PowerShell, use backticks for line continuation:

```powershell
java -jar vault-toolbox-25.1.0.jar `
  -action COUNT `
  -datatype OBJECTS `
  -vaultdns mycompany.veevavault.com `
  -username user@company.com `
  -password mypassword
```

---

## Troubleshooting

### Frontend Issues

#### Port 3000 Already in Use

**Solution 1**: Kill the process using port 3000

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Solution 2**: Change the port in `webpack.config.standalone.js`:
```javascript
devServer: {
    port: 3001,
    // ...
}
```

#### CORS Errors

**Symptoms:**
- "Access to fetch blocked by CORS policy"
- Network errors in console

**Solutions:**
1. Use Chrome Extension instead (no CORS issues)
2. Run Chrome with security disabled (dev only)
3. Use session ID authentication instead of username/password
4. Deploy backend to same domain as frontend

#### Dependencies Won't Install

```bash
cd frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

#### Hot Reload Not Working

1. Stop the dev server (Ctrl+C)
2. Delete `node_modules/.cache`
3. Restart: `npm start`

### Backend Issues

#### Java Not Found

**Error**: `'java' is not recognized`

**Solution**: Install Java 17+
- Download: https://adoptium.net/
- Add to PATH
- Verify: `java -version`

#### Maven Not Found

**Error**: `'mvn' is not recognized`

**Solution**: Install Maven
- Download: https://maven.apache.org/download.cgi
- Add to PATH
- Verify: `mvn -version`

#### Port 8080 Already in Use

**Solution 1**: Use different port
```bash
java -cp vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper 8081
```

Update `frontend/.env`:
```
DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8081/api
```

**Solution 2**: Kill process on port 8080

**Windows:**
```bash
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

#### Build Fails

```bash
cd backend
mvn clean
rm -rf ~/.m2/repository/com/veeva
mvn package
```

#### ClassNotFoundException: HttpServerWrapper

The HTTP server class needs to be compiled first:

```bash
cd backend
mvn clean package
```

Then run:
```bash
java -cp target/vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper
```

### Application Issues

#### Can't Log In

**Check:**
1. Vault DNS is correct (include `.veevavault.com`)
2. Username/password are correct
3. Session ID is still valid
4. User has API access permission
5. Network can reach Vault servers

#### Session Expires Quickly

**Standalone Mode:**
- Sessions stored in localStorage
- Clear browser cache/cookies may clear session
- Use session ID instead of username/password

**Extension Mode:**
- Sessions stored in Chrome cookies
- Check cookie expiration settings

#### Data Tools Not Working

**Check:**
1. Backend server is running: `curl http://localhost:8080/health`
2. Frontend `.env` has correct backend URL
3. User has File Staging permission
4. Vault is accessible from backend server

#### Component Editor Can't Send

**Check:**
1. You're in a non-production environment
2. User has Metadata API permission
3. MDL syntax is correct
4. Component exists in Vault

---

## FAQ

### General Questions

**Q: Is this an official Veeva product?**  
A: Yes, Vault Toolbox is developed and maintained by Veeva Systems.

**Q: Is it free to use?**  
A: Yes, it's open source and free to use.

**Q: Can I use it in production?**  
A: Yes, but use the Chrome Extension. The standalone app is for development.

**Q: Does it work with all Vault types?**  
A: Yes, it works with all Veeva Vault products (Commercial, Clinical, Quality, etc.)

### Technical Questions

**Q: Why do I need a backend server?**  
A: Only for Vault Data Tools. All other features work without it.

**Q: Can I deploy the backend to production?**  
A: Yes, deploy to AWS Lambda as designed. Don't use the HTTP server in production.

**Q: What's the difference between extension and standalone?**  
A: Extension has no CORS issues and better session management. Standalone is for development.

**Q: Can I customize the tools?**  
A: Yes, it's open source. Fork the repository and modify as needed.

**Q: Does it store my credentials?**  
A: No, only session IDs are stored (in cookies or localStorage).

### Feature Questions

**Q: Can I export VQL results to Excel?**  
A: Export to CSV, then open in Excel.

**Q: Can I edit components in production?**  
A: No, component editing only works in non-production environments.

**Q: Can I undo a delete operation?**  
A: No, deletions are permanent. Always test in sandbox first.

**Q: How do I get my session ID for SSO?**  
A: Log into Vault, open DevTools (F12), go to Application → Cookies, copy the session value.

**Q: Can I run multiple queries at once?**  
A: No, run queries sequentially.

---

## Additional Resources

### Documentation

- **Main README**: `README.md` - Project overview
- **Frontend Standalone**: `frontend/STANDALONE.md` - Standalone app details
- **Backend Usage**: `backend/USAGE.md` - CLI usage examples
- **Backend Server**: `backend/HTTP_SERVER.md` - HTTP server setup
- **Full-Stack Setup**: `FULLSTACK_SETUP.md` - Complete setup guide
- **Running Guide**: `RUNNING.md` - Quick start reference

### External Links

- **Vault API Documentation**: https://developer.veevavault.com/docs/
- **VAPIL Library**: https://github.com/veeva/vault-api-library
- **MDL Documentation**: https://developer.veevavault.com/mdl/
- **VQL Documentation**: https://developer.veevavault.com/vql/
- **Community Support**: https://veevaconnect.com/communities/ATeJ3k8lgAA/about

### Scripts Reference

**Frontend:**
```bash
npm install          # Install dependencies
npm start            # Start standalone app (dev server)
npm run build        # Build Chrome extension
npm run dev          # Watch mode for extension
npm run lint         # Check code style
npm run lint:fix     # Fix code style issues
```

**Backend:**
```bash
mvn clean package                    # Build JAR
java -jar vault-toolbox-25.1.0.jar  # Run CLI
start-server.bat                     # Start HTTP server (Windows)
build.bat                            # Build (Windows)
run.bat [args]                       # Run CLI (Windows)
```

---

## Quick Reference Card

### Starting the Application

| Mode | Command |
|------|---------|
| **Standalone App** | `cd frontend && npm start` |
| **Chrome Extension** | `npm run build` → Load in Chrome |
| **Backend Server** | `cd backend && start-server.bat` |
| **Backend CLI** | `java -jar vault-toolbox-25.1.0.jar [args]` |

### Default Ports

| Service | Port | URL |
|---------|------|-----|
| Frontend | 3000 | http://localhost:3000 |
| Backend | 8080 | http://localhost:8080 |

### Essential Files

| File | Purpose |
|------|---------|
| `frontend/.env` | Backend URL configuration |
| `frontend/dist/` | Built Chrome extension |
| `backend/vault-toolbox-25.1.0.jar` | Backend JAR file |
| `backend/target/` | Newly built JAR location |

### Common Commands

```bash
# Full-stack development
cd backend && mvn clean package && java -cp target/vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper
cd frontend && npm start

# Build extension
cd frontend && npm run build

# Backend CLI count
java -jar vault-toolbox-25.1.0.jar -action COUNT -datatype OBJECTS -vaultdns VAULT_DNS -username USER -password PASS

# Check backend health
curl http://localhost:8080/health
```

---

## Support

For issues, questions, or contributions:

1. **Community**: [Vault for Developers on Veeva Connect](https://veevaconnect.com/communities/ATeJ3k8lgAA/about)
2. **GitHub Issues**: Report bugs or request features
3. **Documentation**: Check the docs in this repository
4. **Vault Help**: https://platform.veevavault.help/

---

## License

See the LICENSE file in the root directory.

---

## Version Information

- **Current Version**: 25.1.0
- **Last Updated**: October 2025
- **Supported Vault API Versions**: All current versions
- **Minimum Java Version**: 17
- **Minimum Node Version**: 14

---

**End of Complete User Guide**
