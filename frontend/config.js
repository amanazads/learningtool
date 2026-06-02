// API Configuration
// Runtime config is loaded from env.js when available.
const LOCAL_API_URL = 'http://localhost:3001/api';
const PRODUCTION_API_URL = 'https://learningtool-backend.onrender.com/api';

const isLocalDevelopment = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const runtimeConfig = window.__APP_CONFIG__ || {};

const API_CONFIG = {
    // For local development
    // BASE_URL: LOCAL_API_URL
    
    // For production - Render backend URL
    BASE_URL: runtimeConfig.API_BASE_URL || (isLocalDevelopment ? LOCAL_API_URL : PRODUCTION_API_URL)
};

// Export for use in other scripts
window.API_CONFIG = API_CONFIG;
