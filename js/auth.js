// Firebase Authentication - Login and Signup

import { auth, db, serverTimestamp, isFirebaseConfigured } from './firebase-config.js';
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { 
    collection, 
    addDoc
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { 
    createLocalUser, 
    validateLocalLogin, 
    setLocalSession, 
    getLocalSession, 
    clearLocalSession 
} from './local-storage.js';

// Check if we're on login or signup page (more robust path detection)
const currentPath = window.location.pathname || window.location.href;
const currentFile = window.location.pathname.split('/').pop() || window.location.href.split('/').pop();
const isLoginPage = currentPath.includes('login.html') || currentFile === 'login.html' || currentFile.includes('login');
const isSignupPage = currentPath.includes('signup.html') || currentFile === 'signup.html' || currentFile.includes('signup');
const isDashboardPage = currentPath.includes('admin_dashboard.html') || currentFile === 'admin_dashboard.html' || currentFile.includes('dashboard');

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    
    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm && isLoginPage) {
        const messageContainer = document.getElementById('messageContainer');
        const submitText = document.getElementById('submitText');
        const submitLoader = document.getElementById('submitLoader');

        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;

            // Basic validation
            if (!email || !password) {
                showMessage(messageContainer, 'Please fill in all fields.', 'error');
                return;
            }

            // Show loading state
            submitText.style.display = 'none';
            submitLoader.style.display = 'inline-block';
            messageContainer.innerHTML = '';

            try {
                if (isFirebaseConfigured && auth) {
                    await signInWithEmailAndPassword(auth, email, password);
                } else {
                    const user = await validateLocalLogin(email, password);
                    setLocalSession(user);
                }

                showMessage(messageContainer, 'Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'admin_dashboard.html';
                }, 500);
            } catch (error) {
                // Reset loading state
                submitText.style.display = 'inline';
                submitLoader.style.display = 'none';
                
                // Show error message
                let errorMessage = 'An error occurred during login.';
                switch (error.code) {
                    case 'auth/user-not-found':
                        errorMessage = 'No account found with this email.';
                        break;
                    case 'auth/wrong-password':
                        errorMessage = 'Incorrect password.';
                        break;
                    case 'auth/invalid-email':
                        errorMessage = 'Invalid email address.';
                        break;
                    case 'auth/user-disabled':
                        errorMessage = 'This account has been disabled.';
                        break;
                    case 'auth/too-many-requests':
                        errorMessage = 'Too many failed attempts. Please try again later.';
                        break;
                    case 'auth/network-request-failed':
                        errorMessage = 'Network error. Please check your connection.';
                        break;
                    case 'local/invalid-credentials':
                        errorMessage = 'Invalid email or password.';
                        break;
                }
                showMessage(messageContainer, errorMessage, 'error');
            }
        });
    }

    // Signup Form Handler
    const signupForm = document.getElementById('signupForm');
    if (signupForm && isSignupPage) {
        const messageContainer = document.getElementById('messageContainer');
        const submitText = document.getElementById('submitText');
        const submitLoader = document.getElementById('submitLoader');

        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            // Basic validation
            if (!fullName || !email || !password || !confirmPassword) {
                showMessage(messageContainer, 'Please fill in all fields.', 'error');
                return;
            }

            // Validate passwords match
            if (password !== confirmPassword) {
                showMessage(messageContainer, 'Passwords do not match.', 'error');
                return;
            }

            // Validate password length
            if (password.length < 6) {
                showMessage(messageContainer, 'Password must be at least 6 characters long.', 'error');
                return;
            }

            // Show loading state
            submitText.style.display = 'none';
            submitLoader.style.display = 'inline-block';
            messageContainer.innerHTML = '';

            try {
                if (isFirebaseConfigured && auth && db) {
                    // Create user account
                    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                    const user = userCredential.user;

                    // Save user data to Firestore
                    await addDoc(collection(db, 'users'), {
                        fullName: fullName,
                        email: email,
                        role: 'admin',
                        createdAt: serverTimestamp(),
                        uid: user.uid
                    });
                } else {
                    await createLocalUser(fullName, email, password);
                }

                showMessage(messageContainer, 'Account created successfully! Redirecting to login...', 'success');
                
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);

            } catch (error) {
                // Reset loading state
                submitText.style.display = 'inline';
                submitLoader.style.display = 'none';
                
                // Show error message
                let errorMessage = 'An error occurred during signup.';
                switch (error.code) {
                    case 'auth/email-already-in-use':
                        errorMessage = 'An account with this email already exists.';
                        break;
                    case 'auth/invalid-email':
                        errorMessage = 'Invalid email address.';
                        break;
                    case 'auth/weak-password':
                        errorMessage = 'Password is too weak.';
                        break;
                    case 'auth/network-request-failed':
                        errorMessage = 'Network error. Please check your connection.';
                        break;
                    case 'local/email-exists':
                        errorMessage = 'An account with this email already exists.';
                        break;
                }
                showMessage(messageContainer, errorMessage, 'error');
            }
        });
    }

    // Auth State Listener for Dashboard
    if (isDashboardPage) {
        if (isFirebaseConfigured && auth) {
            onAuthStateChanged(auth, (user) => {
                if (!user) {
                    window.location.href = 'login.html';
                } else {
                    const userEmailElement = document.getElementById('userEmail');
                    if (userEmailElement) {
                        userEmailElement.textContent = user.email;
                    }
                }
            });
        } else {
            const localSession = getLocalSession();
            if (!localSession) {
                window.location.href = 'login.html';
            } else {
                const userEmailElement = document.getElementById('userEmail');
                if (userEmailElement) {
                    userEmailElement.textContent = localSession.email;
                }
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
});

// Utility function to show messages
function showMessage(container, message, type) {
    if (!container) return;
    
    const messageClass = type === 'error' ? 'error-message' : 'success-message';
    container.innerHTML = `<div class="${messageClass}">${message}</div>`;
    
    // Animate message appearance
    if (typeof gsap !== 'undefined') {
        gsap.from(container.children[0], {
            opacity: 0,
            y: -10,
            duration: 0.3,
            ease: 'power2.out'
        });
    }
}
