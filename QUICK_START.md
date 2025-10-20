# Vault Toolbox - Quick Start Guide

## 🚀 5-Minute Setup

### Option 1: Standalone Web App (Easiest)

```bash
# 1. Install dependencies
cd frontend
npm install

# 2. Start the app
npm start
```

✅ Opens at `http://localhost:3000`  
✅ Log in with Vault credentials  
✅ Start using Component Editor and VQL Editor  

---

### Option 2: Chrome Extension (Recommended)

```bash
# 1. Build extension
cd frontend
npm install
npm run build

# 2. Load in Chrome
# - Go to chrome://extensions/
# - Enable "Developer mode"
# - Click "Load unpacked"
# - Select frontend/dist folder
```

✅ No CORS issues  
✅ Auto-detects Vault DNS  
✅ Full feature access  

---

### Option 3: Full-Stack (With Backend)

**Terminal 1 - Backend:**
```bash
cd backend
mvn clean package
java -cp target/vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

✅ All features including Data Tools  
✅ Backend at `http://localhost:8080`  
✅ Frontend at `http://localhost:3000`  

---

## 📋 Prerequisites

| Component | Requirement |
|-----------|-------------|
| **Node.js** | 14+ |
| **Java** | 17+ (only for backend) |
| **Maven** | 3.6+ (only for backend) |
| **Browser** | Chrome, Edge, Firefox |

**Check versions:**
```bash
node --version
npm --version
java -version
mvn -version
```

---

## 🎯 What Can You Do?

### Without Backend
- ✅ Component Editor (MDL)
- ✅ VQL Editor
- ✅ Login/Authentication
- ✅ All Vault API calls

### With Backend
- ✅ Everything above, plus:
- ✅ Count Objects/Documents
- ✅ Delete Objects/Documents (non-prod)

---

## 🔧 Configuration

### Frontend Environment

Edit `frontend/.env`:
```
DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8080/api
```

### Change Ports

**Frontend** - Edit `webpack.config.standalone.js`:
```javascript
devServer: {
    port: 3001,  // Change this
}
```

**Backend** - Pass port as argument:
```bash
java -cp target/vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper 8081
```

---

## 📖 Usage Examples

### Login

**Method 1: Username & Password**
- Vault DNS: `mycompany.veevavault.com`
- Username: `user@company.com`
- Password: `your-password`

**Method 2: Session ID (SSO)**
- Vault DNS: `mycompany.veevavault.com`
- Session ID: Get from browser cookies after logging into Vault

### Component Editor

```
1. Enter: Object.product__v
2. Click "Get"
3. Edit MDL
4. Click "Send" (non-prod only)
```

### VQL Editor

```sql
SELECT id, name__v, status__v 
FROM product__v 
WHERE status__v = 'active__v'
LIMIT 100
```

### Backend CLI

```bash
java -jar vault-toolbox-25.1.0.jar \
  -action COUNT \
  -datatype OBJECTS \
  -vaultdns mycompany.veevavault.com \
  -username user@company.com \
  -password mypassword
```

---

## 🐛 Common Issues

### Port Already in Use

**Frontend:**
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Backend:**
```bash
# Use different port
java -cp target/vault-toolbox-25.1.0.jar com.veeva.vault.server.HttpServerWrapper 8081
```

### CORS Errors (Standalone Mode)

**Solution 1**: Use Chrome Extension instead

**Solution 2**: Run Chrome with CORS disabled (dev only)
```bash
chrome.exe --disable-web-security --user-data-dir="C:/temp/chrome-dev"
```

### Dependencies Won't Install

```bash
cd frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Backend Won't Start

```bash
# Rebuild
cd backend
mvn clean package

# Verify Java
java -version  # Should be 17+

# Check port
netstat -ano | findstr :8080
```

---

## 📚 Documentation

| File | Description |
|------|-------------|
| **COMPLETE_GUIDE.md** | Full user guide with all features |
| **README.md** | Project overview |
| **FULLSTACK_SETUP.md** | Complete full-stack setup |
| **frontend/STANDALONE.md** | Standalone app details |
| **backend/USAGE.md** | Backend CLI usage |
| **backend/HTTP_SERVER.md** | HTTP server setup |

---

## 🆘 Getting Help

1. **Check Documentation**: See files above
2. **Community**: [Vault for Developers](https://veevaconnect.com/communities/ATeJ3k8lgAA/about)
3. **Vault API Docs**: https://developer.veevavault.com/docs/
4. **GitHub Issues**: Report bugs or request features

---

## ⚡ Quick Commands

```bash
# Frontend
npm install                  # Install dependencies
npm start                    # Start standalone app
npm run build               # Build Chrome extension
npm run dev                 # Watch mode for extension

# Backend
mvn clean package           # Build JAR
start-server.bat            # Start HTTP server (Windows)
java -jar vault-toolbox-25.1.0.jar [args]  # Run CLI

# Health Checks
curl http://localhost:3000  # Frontend
curl http://localhost:8080/health  # Backend
```

---

## 🎓 Next Steps

1. ✅ **Start the app** using one of the options above
2. ✅ **Log in** to your Vault
3. ✅ **Try Component Editor** - Load a component
4. ✅ **Try VQL Editor** - Run a simple query
5. ✅ **Read COMPLETE_GUIDE.md** for advanced features

---

**Happy Vaulting! 🚀**
