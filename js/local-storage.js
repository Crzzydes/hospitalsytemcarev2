// Local storage helpers for auth and data fallback when Firebase is not configured

const USERS_KEY = 'gh_local_users_v1';
const SESSION_KEY = 'gh_local_session_v1';
const MESSAGES_KEY = 'gh_local_messages_v1';
const VITALS_KEY = 'gh_local_vitals_v1';

function readJson(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        console.warn(`Unable to parse data for ${key}`, error);
        return fallback;
    }
}

function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function generateId(prefix) {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return `${prefix}_${Math.random().toString(36).slice(2, 11)}`;
}

export async function hashPassword(password) {
    if (typeof crypto !== 'undefined' && crypto.subtle && TextEncoder) {
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return btoa(password);
}

export async function createLocalUser(fullName, email, password) {
    const users = readJson(USERS_KEY, []);
    const normalizedEmail = email.toLowerCase();
    if (users.some(user => user.email === normalizedEmail)) {
        const error = new Error('local/email-exists');
        error.code = 'local/email-exists';
        throw error;
    }

    const passwordHash = await hashPassword(password);
    const user = {
        id: generateId('user'),
        fullName,
        email: normalizedEmail,
        passwordHash,
        createdAt: new Date().toISOString()
    };

    users.push(user);
    writeJson(USERS_KEY, users);
    return user;
}

export async function validateLocalLogin(email, password) {
    const users = readJson(USERS_KEY, []);
    const normalizedEmail = email.toLowerCase();
    const passwordHash = await hashPassword(password);
    const user = users.find(u => u.email === normalizedEmail && u.passwordHash === passwordHash);

    if (!user) {
        const error = new Error('local/invalid-credentials');
        error.code = 'local/invalid-credentials';
        throw error;
    }
    return user;
}

export function setLocalSession(user) {
    const session = {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        createdAt: user.createdAt
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function getLocalSession() {
    return readJson(SESSION_KEY, null);
}

export function clearLocalSession() {
    localStorage.removeItem(SESSION_KEY);
}

export function storeLocalMessage(data) {
    const messages = readJson(MESSAGES_KEY, []);
    messages.unshift({
        ...data,
        id: generateId('msg'),
        timestamp: data.timestamp || new Date().toISOString()
    });
    writeJson(MESSAGES_KEY, messages);
}

export function getLocalMessages() {
    return readJson(MESSAGES_KEY, []);
}

export function storeLocalVital(data) {
    const vitals = readJson(VITALS_KEY, []);
    vitals.unshift({
        ...data,
        id: generateId('vital'),
        submittedAt: data.submittedAt || new Date().toISOString()
    });
    writeJson(VITALS_KEY, vitals);
}

export function getLocalVitals() {
    return readJson(VITALS_KEY, []);
}


