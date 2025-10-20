/**
 * Chrome Extension API Polyfill for Standalone Web App
 * This provides mock implementations of Chrome extension APIs
 * to allow the app to run in a regular browser environment
 */

// Check if we're running in a Chrome extension context
const isExtension = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id;

if (!isExtension) {
    // Create a mock chrome object
    window.chrome = window.chrome || {};

    // Mock chrome.storage API using localStorage
    window.chrome.storage = {
        local: {
            get: (keys, callback) => {
                const result = {};
                if (typeof keys === 'string') {
                    keys = [keys];
                }
                if (Array.isArray(keys)) {
                    keys.forEach(key => {
                        const value = localStorage.getItem(key);
                        if (value !== null) {
                            try {
                                result[key] = JSON.parse(value);
                            } catch (e) {
                                result[key] = value;
                            }
                        }
                    });
                } else if (typeof keys === 'object') {
                    Object.keys(keys).forEach(key => {
                        const value = localStorage.getItem(key);
                        if (value !== null) {
                            try {
                                result[key] = JSON.parse(value);
                            } catch (e) {
                                result[key] = value;
                            }
                        } else {
                            result[key] = keys[key];
                        }
                    });
                }
                if (callback) callback(result);
                return Promise.resolve(result);
            },
            set: (items, callback) => {
                Object.keys(items).forEach(key => {
                    localStorage.setItem(key, JSON.stringify(items[key]));
                });
                if (callback) callback();
                return Promise.resolve();
            },
            remove: (keys, callback) => {
                if (typeof keys === 'string') {
                    keys = [keys];
                }
                keys.forEach(key => localStorage.removeItem(key));
                if (callback) callback();
                return Promise.resolve();
            },
            clear: (callback) => {
                localStorage.clear();
                if (callback) callback();
                return Promise.resolve();
            }
        },
        sync: {
            get: function(...args) { return this.local.get(...args); },
            set: function(...args) { return this.local.set(...args); },
            remove: function(...args) { return this.local.remove(...args); },
            clear: function(...args) { return this.local.clear(...args); }
        }
    };

    // Mock chrome.cookies API using localStorage
    window.chrome.cookies = {
        get: (details, callback) => {
            // Use localStorage to simulate cookies
            const cookieKey = `cookie_${details.name}`;
            const cookieValue = localStorage.getItem(cookieKey);
            
            const cookie = cookieValue ? {
                name: details.name,
                value: cookieValue,
                domain: details.domain || window.location.hostname,
                path: '/',
                secure: false,
                httpOnly: false,
                sameSite: 'no_restriction'
            } : null;
            
            if (callback) callback(cookie);
            return Promise.resolve(cookie);
        },
        getAll: (details, callback) => {
            console.warn('chrome.cookies.getAll is not available in standalone mode');
            if (callback) callback([]);
            return Promise.resolve([]);
        },
        set: (details, callback) => {
            // Store cookie value in localStorage
            const cookieKey = `cookie_${details.name}`;
            if (details.value) {
                localStorage.setItem(cookieKey, details.value);
            }
            
            const cookie = {
                name: details.name,
                value: details.value,
                domain: details.domain || window.location.hostname,
                path: details.path || '/',
                secure: details.secure || false,
                httpOnly: details.httpOnly || false,
                sameSite: details.sameSite || 'no_restriction'
            };
            
            if (callback) callback(cookie);
            return Promise.resolve(cookie);
        },
        remove: (details, callback) => {
            // Remove cookie from localStorage
            const cookieKey = `cookie_${details.name}`;
            localStorage.removeItem(cookieKey);
            
            if (callback) callback(null);
            return Promise.resolve(null);
        }
    };

    // Mock chrome.runtime API
    window.chrome.runtime = {
        id: 'standalone-app',
        sendMessage: (message, callback) => {
            console.warn('chrome.runtime.sendMessage is not available in standalone mode', message);
            if (callback) callback();
            return Promise.resolve();
        },
        onMessage: {
            addListener: (callback) => {
                console.warn('chrome.runtime.onMessage.addListener is not available in standalone mode');
            }
        },
        getURL: (path) => {
            return path;
        }
    };

    console.log('Chrome Extension API polyfill loaded for standalone mode');
}

export default window.chrome;
