// Admin Dashboard - View Messages and Patient Vitals

import { auth, db, isFirebaseConfigured } from './firebase-config.js';
import { 
    onAuthStateChanged,
    signOut
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { 
    collection, 
    query, 
    orderBy, 
    onSnapshot
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { 
    getLocalSession, 
    clearLocalSession,
    getLocalMessages,
    getLocalVitals
} from './local-storage.js';

// Check authentication
if (isFirebaseConfigured && auth) {
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            window.location.href = 'login.html';
        } else {
            // User is authenticated, load data
            loadMessages();
            loadVitals();
            
            // Display user email
            const userEmailElement = document.getElementById('userEmail');
            if (userEmailElement) {
                userEmailElement.textContent = user.email;
            }
        }
    });
} else {
    // Local storage mode
    const session = getLocalSession();
    if (!session) {
        window.location.href = 'login.html';
    } else {
        // User is authenticated, load data
        loadMessages();
        loadVitals();
        
        // Display user email
        const userEmailElement = document.getElementById('userEmail');
        if (userEmailElement) {
            userEmailElement.textContent = session.email;
        }
    }
}

// Load Messages
function loadMessages() {
    const messagesLoading = document.getElementById('messagesLoading');
    const messagesTable = document.getElementById('messagesTable');
    const messagesBody = document.getElementById('messagesBody');
    const messagesEmpty = document.getElementById('messagesEmpty');

    if (isFirebaseConfigured && db) {
        // Firebase mode
        const messagesRef = collection(db, 'messages');
        const q = query(messagesRef, orderBy('timestamp', 'desc'));

        onSnapshot(q, (snapshot) => {
            messagesLoading.style.display = 'none';
            
            if (snapshot.empty) {
                messagesTable.style.display = 'none';
                messagesEmpty.style.display = 'block';
                return;
            }

            messagesTable.style.display = 'block';
            messagesEmpty.style.display = 'none';
            messagesBody.innerHTML = '';

            snapshot.forEach((doc) => {
                const data = doc.data();
                const row = document.createElement('tr');
                
                // Format timestamp
                const timestamp = data.timestamp ? formatTimestamp(data.timestamp.toDate()) : 'N/A';
                
                row.innerHTML = `
                    <td>${escapeHtml(data.name || 'N/A')}</td>
                    <td>${escapeHtml(data.email || 'N/A')}</td>
                    <td>${escapeHtml(data.message || 'N/A')}</td>
                    <td>${timestamp}</td>
                `;
                
                messagesBody.appendChild(row);
            });

            // Animate table rows with GSAP
            if (typeof gsap !== 'undefined') {
                gsap.from(messagesBody.querySelectorAll('tr'), {
                    opacity: 0,
                    x: -20,
                    duration: 0.5,
                    stagger: 0.05,
                    ease: 'power2.out'
                });
            }
        }, (error) => {
            console.error('Error loading messages:', error);
            messagesLoading.style.display = 'none';
            messagesTable.style.display = 'none';
            messagesEmpty.style.display = 'block';
            messagesEmpty.textContent = 'Error loading messages.';
        });
    } else {
        // Local storage mode
        messagesLoading.style.display = 'none';
        const messages = getLocalMessages();
        
        if (messages.length === 0) {
            messagesTable.style.display = 'none';
            messagesEmpty.style.display = 'block';
            return;
        }

        messagesTable.style.display = 'block';
        messagesEmpty.style.display = 'none';
        messagesBody.innerHTML = '';

        messages.forEach((data) => {
            const row = document.createElement('tr');
            const timestamp = data.timestamp ? formatTimestamp(new Date(data.timestamp)) : 'N/A';
            
            row.innerHTML = `
                <td>${escapeHtml(data.name || 'N/A')}</td>
                <td>${escapeHtml(data.email || 'N/A')}</td>
                <td>${escapeHtml(data.message || 'N/A')}</td>
                <td>${timestamp}</td>
            `;
            
            messagesBody.appendChild(row);
        });

        // Animate table rows with GSAP
        if (typeof gsap !== 'undefined') {
            gsap.from(messagesBody.querySelectorAll('tr'), {
                opacity: 0,
                x: -20,
                duration: 0.5,
                stagger: 0.05,
                ease: 'power2.out'
            });
        }
    }
}

// Load Patient Vitals
function loadVitals() {
    const vitalsLoading = document.getElementById('vitalsLoading');
    const vitalsTable = document.getElementById('vitalsTable');
    const vitalsBody = document.getElementById('vitalsBody');
    const vitalsEmpty = document.getElementById('vitalsEmpty');

    if (isFirebaseConfigured && db) {
        // Firebase mode
        const vitalsRef = collection(db, 'patients');
        const q = query(vitalsRef, orderBy('submittedAt', 'desc'));

        onSnapshot(q, (snapshot) => {
            vitalsLoading.style.display = 'none';
            
            if (snapshot.empty) {
                vitalsTable.style.display = 'none';
                vitalsEmpty.style.display = 'block';
                return;
            }

            vitalsTable.style.display = 'block';
            vitalsEmpty.style.display = 'none';
            vitalsBody.innerHTML = '';

            snapshot.forEach((doc) => {
                const data = doc.data();
                const row = document.createElement('tr');
                
                // Format timestamp
                const timestamp = data.submittedAt ? formatTimestamp(data.submittedAt.toDate()) : 'N/A';
                
                row.innerHTML = `
                    <td>${escapeHtml(data.fullName || 'N/A')}</td>
                    <td>${escapeHtml(data.vitalType || 'N/A')}</td>
                    <td>${escapeHtml(data.readingValue || 'N/A')}</td>
                    <td>${timestamp}</td>
                `;
                
                vitalsBody.appendChild(row);
            });

            // Animate table rows with GSAP
            if (typeof gsap !== 'undefined') {
                gsap.from(vitalsBody.querySelectorAll('tr'), {
                    opacity: 0,
                    x: -20,
                    duration: 0.5,
                    stagger: 0.05,
                    ease: 'power2.out'
                });
            }
        }, (error) => {
            console.error('Error loading vitals:', error);
            vitalsLoading.style.display = 'none';
            vitalsTable.style.display = 'none';
            vitalsEmpty.style.display = 'block';
            vitalsEmpty.textContent = 'Error loading vital readings.';
        });
    } else {
        // Local storage mode
        vitalsLoading.style.display = 'none';
        const vitals = getLocalVitals();
        
        if (vitals.length === 0) {
            vitalsTable.style.display = 'none';
            vitalsEmpty.style.display = 'block';
            return;
        }

        vitalsTable.style.display = 'block';
        vitalsEmpty.style.display = 'none';
        vitalsBody.innerHTML = '';

        vitals.forEach((data) => {
            const row = document.createElement('tr');
            const timestamp = data.submittedAt ? formatTimestamp(new Date(data.submittedAt)) : 'N/A';
            
            row.innerHTML = `
                <td>${escapeHtml(data.fullName || 'N/A')}</td>
                <td>${escapeHtml(data.vitalType || 'N/A')}</td>
                <td>${escapeHtml(data.readingValue || 'N/A')}</td>
                <td>${timestamp}</td>
            `;
            
            vitalsBody.appendChild(row);
        });

        // Animate table rows with GSAP
        if (typeof gsap !== 'undefined') {
            gsap.from(vitalsBody.querySelectorAll('tr'), {
                opacity: 0,
                x: -20,
                duration: 0.5,
                stagger: 0.05,
                ease: 'power2.out'
            });
        }
    }
}

// Logout Handler
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        try {
            if (isFirebaseConfigured && auth) {
                await signOut(auth);
            } else {
                clearLocalSession();
            }
            window.location.href = 'login.html';
        } catch (error) {
            console.error('Logout error:', error);
            alert('Error logging out. Please try again.');
        }
    });
}

// Utility Functions
function formatTimestamp(date) {
    if (!date) return 'N/A';
    
    const now = new Date();
    const diff = now - date;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
        return `${days} day${days > 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
        return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else if (minutes > 0) {
        return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    } else {
        return 'Just now';
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

