# Setup Guide - General Hospital Home Health System

## Quick Start

### Step 1: Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project" or select an existing project
3. Follow the setup wizard

### Step 2: Enable Firebase Services

#### Authentication
1. Go to **Authentication** → **Get Started**
2. Enable **Email/Password** sign-in method
3. Save

#### Firestore Database
1. Go to **Firestore Database** → **Create Database**
2. Start in **test mode** (we'll update rules later)
3. Choose a location
4. Click **Enable**

#### Storage
1. Go to **Storage** → **Get Started**
2. Start in **test mode**
3. Choose a location
4. Click **Done**

### Step 3: Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll to **Your apps** section
3. Click **Web** icon (`</>`)
4. Register app with a nickname (e.g., "Hospital Website")
5. Copy the configuration object

### Step 4: Update Configuration File

Open `js/firebase-config.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",           // Replace with your API key
    authDomain: "YOUR_AUTH_DOMAIN",   // Replace with your auth domain
    projectId: "YOUR_PROJECT_ID",      // Replace with your project ID
    storageBucket: "YOUR_BUCKET",     // Replace with your storage bucket
    messagingSenderId: "YOUR_SENDER_ID", // Replace with your sender ID
    appId: "YOUR_APP_ID"              // Replace with your app ID
};
```

### Step 5: Deploy Firestore Rules

1. Install Firebase CLI (if not installed):
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase (if not already done):
   ```bash
   firebase init
   ```
   - Select: Firestore, Storage, Hosting
   - Use existing project
   - Choose your project
   - Accept defaults for file locations

4. Deploy rules:
   ```bash
   firebase deploy --only firestore:rules,storage:rules
   ```

### Step 6: Test Locally

1. Open `index.html` in a browser or use a local server:
   ```bash
   # Python
   python -m http.server 8000
   
   # Node.js
   npx http-server
   ```

2. Navigate to `http://localhost:8000`

3. Test the contact form and patient vital submission

4. Create an admin account:
   - Go to `/signup.html`
   - Create an account
   - Login at `/login.html`
   - Access dashboard at `/admin_dashboard.html`

### Step 7: Deploy to Firebase Hosting

1. Build and deploy:
   ```bash
   firebase deploy
   ```

2. Your site will be live at: `https://YOUR_PROJECT_ID.web.app`

## Testing Checklist

- [ ] Home page loads correctly
- [ ] Navigation works on all pages
- [ ] Contact form submits successfully
- [ ] Patient vital form submits successfully
- [ ] Signup creates account and redirects to login
- [ ] Login authenticates and redirects to dashboard
- [ ] Dashboard shows messages and vitals
- [ ] Logout works correctly
- [ ] Mobile navigation (hamburger menu) works
- [ ] GSAP animations trigger on scroll
- [ ] All pages are responsive

## Troubleshooting

### Firebase Connection Errors
- Verify your Firebase config values are correct
- Check browser console for specific error messages
- Ensure Firebase services are enabled in console

### Authentication Issues
- Verify Email/Password is enabled in Firebase Console
- Check that Firestore rules allow user creation
- Clear browser cache and try again

### Firestore Permission Errors
- Deploy updated Firestore rules:
  ```bash
  firebase deploy --only firestore:rules
  ```
- Check rules in Firebase Console → Firestore → Rules

### CORS Errors
- Ensure you're testing on a local server, not file:// protocol
- Check Firebase project settings for authorized domains

## Next Steps

1. Add custom images to replace SVG placeholders
2. Configure Google Analytics (if needed)
3. Set up custom domain in Firebase Hosting
4. Add payment integration (M-Pesa, PayPal, Stripe)
5. Implement additional features from roadmap

## Support

For issues or questions:
- Check Firebase documentation: https://firebase.google.com/docs
- Review project README.md
- Contact: info@generalhospital.com

