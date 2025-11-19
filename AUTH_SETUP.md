# Authentication Setup Guide

## Overview

The login/signup system now works in **two modes**:

1. **Firebase Mode** (when Firebase is configured) - Uses Firebase Authentication and Firestore
2. **Local Storage Mode** (fallback) - Uses browser localStorage when Firebase is not configured

## How It Works

### Firebase Mode (Recommended for Production)

1. **Configure Firebase**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a project or use an existing one
   - Enable **Authentication** with **Email/Password** sign-in method
   - Enable **Firestore Database**
   - Get your Firebase config from Project Settings → Your apps → Web app

2. **Update Configuration**:
   - Open `js/firebase-config.js`
   - Replace all placeholder values:
     ```javascript
     const firebaseConfig = {
         apiKey: "your-actual-api-key",
         authDomain: "your-project.firebaseapp.com",
         projectId: "your-project-id",
         storageBucket: "your-project.appspot.com",
         messagingSenderId: "123456789",
         appId: "your-app-id"
     };
     ```

3. **Test**:
   - Go to `signup.html` and create an account
   - Go to `login.html` and log in
   - You'll be redirected to `admin_dashboard.html`

### Local Storage Mode (Works Without Firebase)

If Firebase is **not configured** (still has placeholder values), the system automatically falls back to **local storage mode**:

- ✅ Signup works - stores user data in browser localStorage
- ✅ Login works - validates against localStorage
- ✅ Session management - maintains login state
- ✅ Contact form - saves messages to localStorage
- ✅ Patient vitals - saves to localStorage
- ✅ Dashboard - displays data from localStorage

**Note**: Local storage data is browser-specific and will be lost if you clear browser data.

## Features

### Signup Page (`signup.html`)
- Full name, email, password, and confirm password fields
- Password validation (minimum 6 characters)
- Password match validation
- Creates user account (Firebase or localStorage)
- Redirects to login page after successful signup

### Login Page (`login.html`)
- Email and password fields
- Validates credentials
- Maintains session
- Redirects to admin dashboard after successful login
- Shows helpful error messages

### Admin Dashboard (`admin_dashboard.html`)
- Protected route - redirects to login if not authenticated
- Displays user email
- Shows contact messages (from Firebase or localStorage)
- Shows patient vital readings (from Firebase or localStorage)
- Logout button

## Security Notes

### Firebase Mode
- Uses Firebase Authentication (secure, encrypted)
- Data stored in Firestore (cloud database)
- Session managed by Firebase
- Production-ready

### Local Storage Mode
- Data stored in browser localStorage (not encrypted)
- Session stored in localStorage
- **Not secure for production** - use only for development/testing
- Data is browser-specific

## Troubleshooting

### "Firebase config is missing placeholder replacements"
- This is normal if you haven't configured Firebase yet
- System will use local storage mode automatically
- To use Firebase, update `js/firebase-config.js` with your Firebase config

### Login/Signup not working
1. Check browser console for errors
2. Verify Firebase config if using Firebase mode
3. Check that forms are submitting (no JavaScript errors)
4. Try clearing browser cache/localStorage

### Dashboard shows "No messages" or "No vitals"
- If using Firebase: Check Firestore database in Firebase Console
- If using localStorage: Check browser DevTools → Application → Local Storage
- Data might not exist yet - submit a contact form or vital reading first

## Testing Checklist

- [ ] Signup creates account successfully
- [ ] Login with created account works
- [ ] Dashboard loads after login
- [ ] User email displays in dashboard
- [ ] Contact form submissions appear in dashboard
- [ ] Patient vital submissions appear in dashboard
- [ ] Logout works and redirects to login
- [ ] Cannot access dashboard without login

## Next Steps

1. **For Production**: Configure Firebase and deploy
2. **For Development**: Can use local storage mode for quick testing
3. **Customization**: Modify forms, validation, or UI as needed

---

**Status**: ✅ Login/Signup system is fully functional!

