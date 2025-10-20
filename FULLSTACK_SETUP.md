# Full-Stack Setup Guide - Vault Toolbox

This guide shows you how to run both frontend and backend together locally.

## Architecture Overview

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────────┐
│  Frontend       │  HTTP   │  Backend         │   API   │  Veeva Vault    │
│  (React)        │────────>│  (Java Server)   │────────>│  (Cloud)        │
│  Port 3000      │         │  Port 8080       │         │                 │
└─────────────────┘         └──────────────────┘         └─────────────────┘
```

## Quick Start

### Step 1: Start the Backend Server

```bash
cd backend
java -cp vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper
```

Or use the convenience script:
```bash
cd backend
start-server.bat
```

The server will start on `http://localhost:8080`

### Step 2: Configure Frontend

Edit `frontend/.env`:
```
DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8080/api
```

### Step 3: Start the Frontend

```bash
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000`

---

## Detailed Instructions

### Backend Setup

#### Option A: Use Pre-built JAR (Quick)

The HTTP server class is already in the JAR. Just run:

```bash
cd backend
java -cp vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper
```

**Custom port:**
```bash
java -cp vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper 8081
```

#### Option B: Build from Source

If you want to rebuild with the HTTP server:

1. **The HTTP server code is already created** at:
   `src/main/java/com/veeva/vault/server/HttpServerWrapper.java`

2. **Build:**
   ```bash
   cd backend
   mvn clean package
   ```

3. **Run:**
   ```bash
   java -cp target/vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper
   ```

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure backend URL:**
   
   Edit `frontend/.env`:
   ```
   DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8080/api
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

   The app opens at `http://localhost:3000`

---

## Testing the Setup

### 1. Test Backend Health

Open in browser or use curl:
```bash
curl http://localhost:8080/health
```

Expected response:
```json
{"status":"OK","service":"Vault Toolbox Backend"}
```

### 2. Test Frontend Connection

1. Open `http://localhost:3000` in your browser
2. Log in to a Vault
3. Navigate to "Vault Data Tools"
4. Try a "Count" operation
5. Check browser console and backend logs for activity

---

## What Each Component Does

### Frontend (Port 3000)
- **Component Editor**: Direct Vault API calls (no backend needed)
- **VQL Editor**: Direct Vault API calls (no backend needed)
- **Vault Data Tools**: Calls backend at `/api` endpoint

### Backend (Port 8080)
- **Endpoint**: `/api` - Handles Data Tools requests
- **Endpoint**: `/health` - Health check
- **Function**: Processes count/delete operations for objects and documents

---

## Troubleshooting

### Backend Won't Start

**Error: "Port already in use"**
```bash
# Use a different port
java -cp vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper 8081

# Update frontend .env accordingly
DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8081/api
```

**Error: "ClassNotFoundException: HttpServerWrapper"**
- The class might not be in the pre-built JAR
- Rebuild from source: `mvn clean package`

**Error: "Java not found"**
- Install Java 17+: https://adoptium.net/
- Verify: `java -version`

### Frontend Can't Connect to Backend

**Check backend is running:**
```bash
curl http://localhost:8080/health
```

**Check .env configuration:**
```bash
cd frontend
cat .env
# Should show: DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8080/api
```

**Restart frontend after .env changes:**
```bash
# Stop the dev server (Ctrl+C)
npm start
```

**Check browser console:**
- Open Developer Tools (F12)
- Look for CORS errors or network errors
- Verify the request URL matches your backend

### CORS Errors

The HTTP server includes CORS headers. If you still see CORS errors:

1. **Verify backend is running** on the correct port
2. **Check frontend .env** has the correct URL
3. **Restart both** frontend and backend
4. **Clear browser cache** and reload

### Data Tools Not Working

**Symptoms:**
- Count/Delete buttons don't work
- No response or error messages

**Solutions:**

1. **Check backend logs** for errors
2. **Verify Vault credentials** are correct
3. **Check Vault permissions**:
   - Application > API > Access API
   - Application > File Staging > Access
4. **Test with CLI** first:
   ```bash
   java -jar vault-toolbox-25.1.0.jar -action COUNT -datatype OBJECTS -vaultdns mycompany.veevavault.com -username user@company.com -password pass123
   ```

---

## Production Deployment

### For Production Use

**Don't use the HTTP server wrapper in production.** Instead:

1. **Deploy to AWS Lambda:**
   - Upload `vault-toolbox-25.1.0.jar`
   - Handler: `com.veeva.vault.handlers.LambdaHandler::handleRequest`
   - Configure API Gateway

2. **Update frontend .env:**
   ```
   DEVELOPER_TOOLBOX_LAMBDA_URL=https://your-api-gateway-url.amazonaws.com/prod
   ```

3. **Build frontend:**
   ```bash
   cd frontend
   npm run build
   ```

### Why AWS Lambda for Production?

- ✅ Serverless (no server management)
- ✅ Auto-scaling
- ✅ Pay per use
- ✅ Built-in security
- ✅ High availability

---

## Port Configuration

### Default Ports

| Service | Port | URL |
|---------|------|-----|
| Frontend | 3000 | http://localhost:3000 |
| Backend | 8080 | http://localhost:8080 |

### Changing Ports

**Backend:**
```bash
java -cp vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper 8081
```

**Frontend:**
Edit `webpack.config.standalone.js`:
```javascript
devServer: {
    port: 3001,  // Change this
    // ...
}
```

Then update `.env` with new backend port:
```
DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8081/api
```

---

## Development Workflow

### Typical Development Session

1. **Start backend:**
   ```bash
   cd backend
   start-server.bat
   ```

2. **Start frontend:**
   ```bash
   cd frontend
   npm start
   ```

3. **Make changes** to code

4. **Frontend changes**: Auto-reload (hot module replacement)

5. **Backend changes**: 
   - Stop server (Ctrl+C)
   - Rebuild: `mvn clean package`
   - Restart server

---

## Environment Variables

### Backend

Set via system environment or command line:

| Variable | Description | Default |
|----------|-------------|---------|
| `LOG_LEVEL` | Logging level | INFO |

### Frontend

Set in `frontend/.env`:

| Variable | Description | Example |
|----------|-------------|---------|
| `DEVELOPER_TOOLBOX_LAMBDA_URL` | Backend API URL | http://localhost:8080/api |

---

## Scripts Reference

### Backend Scripts

```bash
# Start HTTP server (default port 8080)
start-server.bat

# Start on custom port
start-server.bat 8081

# Build from source
build.bat

# Run CLI tool
run.bat -action COUNT -datatype OBJECTS ...
```

### Frontend Scripts

```bash
# Install dependencies
npm install

# Start dev server (standalone app)
npm start

# Build Chrome extension
npm run build

# Watch mode for extension development
npm run dev

# Lint code
npm run lint
```

---

## Next Steps

1. ✅ **Start backend server**
2. ✅ **Configure frontend .env**
3. ✅ **Start frontend**
4. ✅ **Test the connection**
5. ✅ **Start developing!**

---

## Support

- **Backend Issues**: Check `backend/README.md` and `backend/HTTP_SERVER.md`
- **Frontend Issues**: Check `frontend/STANDALONE.md`
- **General**: Check main `README.md`
- **Community**: [Vault for Developers on Veeva Connect](https://veevaconnect.com/communities/ATeJ3k8lgAA/about)
