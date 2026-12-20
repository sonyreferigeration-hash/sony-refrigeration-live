/**
 * Environment-based API & feature configuration.
 * Backend submission is disabled by default so the app runs 100% client-side
 * with WhatsApp dispatch until a Node.js or Firebase backend is explicitly wired.
 */
const rawTimeout = Number(import.meta.env.VITE_API_TIMEOUT_MS);

export const envConfig = Object.freeze({
  backendEnabled: String(import.meta.env.VITE_BACKEND_ENABLED).toLowerCase() === 'true',
  backendProvider: import.meta.env.VITE_BACKEND_PROVIDER || 'node-rest',
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, ''),
  apiTimeoutMs: Number.isFinite(rawTimeout) && rawTimeout > 0 ? rawTimeout : 10000,
  firebase: {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  },
});
