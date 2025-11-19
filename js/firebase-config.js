// Firebase Configuration
// Replace these placeholders with your actual Firebase project configuration

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { getFirestore, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { getStorage } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js';

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_BUCKET",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const hasValidConfig = Object.values(firebaseConfig).every((value) => {
    return typeof value === 'string' && value.trim() !== '' && !value.includes('YOUR_');
});

let app = null;
let auth = null;
let db = null;
let storage = null;

if (hasValidConfig) {
    try {
        app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        db = getFirestore(app);
        storage = getStorage(app);
    } catch (error) {
        console.error('Firebase initialization error:', error);
        console.warn('Falling back to local storage mode for auth/data.');
    }
} else {
    console.warn('Firebase config is missing placeholder replacements. Falling back to local storage mode for auth/data.');
}

// Export serverTimestamp - use Firebase's if available, otherwise return a function that returns current date
// Note: When Firebase is not configured, this won't be used (local storage uses Date directly)
// But we export it for compatibility
const exportedServerTimestamp = (hasValidConfig && db) ? serverTimestamp : (() => new Date());

export const isFirebaseConfigured = hasValidConfig && app !== null && auth !== null && db !== null;
export { auth, db, storage };
export { exportedServerTimestamp as serverTimestamp };

