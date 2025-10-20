# Quick Start Guide - Vault Toolbox

This guide shows you how to run both the frontend and backend of Vault Toolbox.

## Overview

Vault Toolbox consists of two parts:
- **Frontend**: React-based UI (Chrome Extension or Standalone Web App)
- **Backend**: Java-based API handler (AWS Lambda or CLI)

---

## Running the Frontend

### As a Standalone Web App (Recommended for Development)

```bash
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000`

**Note**: You may encounter CORS issues when making API calls. See `frontend/STANDALONE.md` for solutions.

### As a Chrome Extension

1. Build the extension:
   ```bash
   cd frontend
   npm install
   npm run build
   ```

2. Load in Chrome:
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `frontend/dist` folder

---

## Running the Backend

### Quick Start (Pre-built JAR)

The backend has a pre-built JAR file ready to use:

```bash
cd backend
java -jar vault-toolbox-25.1.0.jar [arguments]
```

### Using the Convenience Scripts (Windows)

**Build the backend:**
```bash
cd backend
build.bat
```

**Run the backend:**
```bash
cd backend
run.bat [arguments]
```

### Build from Source

If you want to rebuild the backend:

```bash
cd backend
mvn clean package
java -jar target/vault-toolbox-25.1.0.jar [arguments]
```

---

## Prerequisites

### Frontend Requirements
- **Node.js** 14+ and npm
- Modern web browser (Chrome, Edge, Firefox)

### Backend Requirements
- **Java 17** or higher ([Download](https://adoptium.net/))
- **Maven 3.6+** ([Download](https://maven.apache.org/download.cgi))

### Check Your Installation

```bash
# Check Node.js
node --version

# Check npm
npm --version

# Check Java
java -version

# Check Maven
mvn -version
```

---

## Project Structure

```
Vault-Toolbox/
├── frontend/                    # React frontend
│   ├── src/                    # Source code
│   ├── dist/                   # Built Chrome extension
│   ├── dist-standalone/        # Built standalone app
│   ├── package.json
│   ├── webpack.config.js       # Extension build config
│   ├── webpack.config.standalone.js  # Standalone build config
│   └── STANDALONE.md           # Standalone app documentation
│
├── backend/                     # Java backend
│   ├── src/                    # Source code
│   ├── target/                 # Built artifacts
│   ├── pom.xml                 # Maven configuration
│   ├── vault-toolbox-25.1.0.jar  # Pre-built JAR
│   ├── build.bat               # Build script (Windows)
│   ├── run.bat                 # Run script (Windows)
│   └── README.md               # Backend documentation
│
└── README.md                    # Main project README
```

---

## Common Commands

### Frontend

```bash
# Install dependencies
cd frontend
npm install

# Run as standalone web app (dev server)
npm start

# Build Chrome extension
npm run build

# Build and watch for changes (extension dev mode)
npm run dev

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix
```

### Backend

```bash
# Build the backend
cd backend
mvn clean package

# Run the backend
java -jar vault-toolbox-25.1.0.jar [args]

# Or use the pre-built JAR
java -jar vault-toolbox-25.1.0.jar [args]

# Build without tests
mvn clean package -DskipTests

# Clean build artifacts
mvn clean
```

---

## Development Workflow

### Frontend Development

1. **Start the dev server:**
   ```bash
   cd frontend
   npm start
   ```

2. **Make changes** to files in `src/`

3. **Hot reload** will automatically update the browser

### Backend Development

1. **Make changes** to Java files in `src/main/java/`

2. **Rebuild:**
   ```bash
   mvn clean package
   ```

3. **Test:**
   ```bash
   java -jar target/vault-toolbox-25.1.0.jar [test-args]
   ```

---

## Troubleshooting

### Frontend Issues

**Port 3000 already in use:**
- Change the port in `webpack.config.standalone.js`
- Or kill the process using port 3000

**CORS errors:**
- Run Chrome with CORS disabled (dev only)
- Use the Chrome extension instead
- See `frontend/STANDALONE.md` for details

**Dependencies not installing:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Backend Issues

**Java version error:**
- Ensure Java 17+ is installed: `java -version`
- Set JAVA_HOME environment variable

**Maven not found:**
- Install Maven or use IDE's built-in Maven
- Verify with: `mvn -version`

**Build fails:**
```bash
cd backend
mvn clean
rm -rf ~/.m2/repository/com/veeva  # Clear cache
mvn package
```

**JAR not found:**
- Check if `vault-toolbox-25.1.0.jar` exists in backend folder
- Or build it: `mvn clean package`
- JAR will be in `target/` folder

---

## Next Steps

1. **Read the main README**: `README.md` for feature overview
2. **Frontend standalone mode**: See `frontend/STANDALONE.md`
3. **Backend details**: See `backend/README.md`
4. **AWS Lambda deployment**: See `backend/README.md` for Lambda setup

---

## Support

- **Community**: [Vault for Developers on Veeva Connect](https://veevaconnect.com/communities/ATeJ3k8lgAA/about)
- **API Docs**: [Veeva Vault API Documentation](https://developer.veevavault.com/docs/)
- **Issues**: Check the project's issue tracker

---

## Quick Reference

| Task | Command |
|------|---------|
| Run frontend (standalone) | `cd frontend && npm start` |
| Build frontend (extension) | `cd frontend && npm run build` |
| Run backend | `cd backend && java -jar vault-toolbox-25.1.0.jar` |
| Build backend | `cd backend && mvn clean package` |
| Install frontend deps | `cd frontend && npm install` |
| Check Java version | `java -version` |
| Check Node version | `node --version` |
