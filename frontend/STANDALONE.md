# Running Vault Toolbox as a Standalone Web Application

This guide explains how to run Vault Toolbox as a standalone web application instead of a Chrome extension.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Run the Development Server

```bash
npm start
```

This will:
- Start a webpack dev server on `http://localhost:3000`
- Automatically open the app in your default browser
- Enable hot module reloading for development

## Important Notes

### Chrome Extension API Limitations

The standalone version includes polyfills for Chrome extension APIs:

- **chrome.storage**: Replaced with `localStorage`
  - All storage operations work the same way
  - Data persists in the browser's localStorage

- **chrome.cookies**: Limited functionality
  - Cookie operations will log warnings
  - You may need to handle authentication differently

### CORS Issues

Since the app makes API calls to Veeva Vault servers, you may encounter CORS (Cross-Origin Resource Sharing) issues when running as a standalone app. 

**Solutions:**

1. **Use a CORS proxy** (for development only)
2. **Run Chrome with CORS disabled** (for development only):
   ```bash
   chrome.exe --disable-web-security --user-data-dir="C:/temp/chrome-dev"
   ```
3. **Use the Chrome extension version** for production use

### Authentication

- Session-based authentication should work normally
- Cookie-based features may have limitations
- Consider using session ID authentication instead of username/password

## Building for Production

To create a production build of the standalone app:

```bash
npm run build
```

The built files will be in the `dist-standalone` directory. You can serve these files using any static file server.

### Serve the Production Build

```bash
# Using Python
python -m http.server 8000 --directory dist-standalone

# Using Node.js (install serve globally first: npm install -g serve)
serve dist-standalone

# Using PHP
php -S localhost:8000 -t dist-standalone
```

## Differences from Chrome Extension

| Feature | Chrome Extension | Standalone App |
|---------|-----------------|----------------|
| Storage | chrome.storage | localStorage |
| Cookies | Full access | Limited/None |
| CORS | Bypassed | Subject to browser CORS |
| Installation | Chrome Web Store | Direct URL access |
| Updates | Automatic | Manual refresh |

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can change it in `webpack.config.standalone.js`:

```javascript
devServer: {
    port: 3001, // Change to any available port
    // ... other settings
}
```

### API Connection Issues

1. Check that you're using the correct Vault DNS
2. Verify your network can reach the Vault servers
3. Try using session ID authentication instead of username/password
4. Check browser console for specific error messages

### Storage Not Persisting

- Check browser settings to ensure localStorage is enabled
- Verify you're not in incognito/private mode
- Clear browser cache and try again

## Development vs Extension Mode

The app automatically detects whether it's running as a Chrome extension or standalone:

- **Extension mode**: Uses native Chrome APIs
- **Standalone mode**: Uses polyfills (localStorage, etc.)

No code changes are needed to switch between modes.

## Support

For issues specific to standalone mode, please check:
1. Browser console for error messages
2. Network tab for failed API calls
3. Application tab for localStorage data

For general Vault Toolbox support, visit the [Vault for Developers community](https://veevaconnect.com/communities/ATeJ3k8lgAA/about) on Veeva Connect.
