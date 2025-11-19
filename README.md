# General Hospital – Home Health System

A fully responsive website showcasing General Hospital's Home Health Care services, features, and technological capabilities.

## 🏥 Project Overview

This project is a comprehensive hospital website that includes:
- Informational pages about the hospital and services
- Home Health Care service documentation
- Patient support system MVP
- Admin dashboard for managing patient data

## 🚀 Features

### Pages
- **Home** - Hero section, services overview, and home health highlights
- **About** - Hospital history, capacity, statistics, and quality metrics
- **Services** - Home Health Care details, Lifeline feature, and all departments
- **Technology** - Remote monitoring system explanation
- **Contact** - Contact form and patient vital submission form
- **Login/Signup** - Firebase Authentication for admin access
- **Admin Dashboard** - Protected route to view messages and patient vitals

### Design System
- **Neumorphism UI** - Modern soft shadow design
- **Color Scheme** - Hospital aesthetic (white, blue, light grey)
- **Typography** - Poppins (headings) and Inter (body)
- **Animations** - GSAP scroll reveals, hover effects, micro-interactions

### Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6 Modules)
- **Backend**: Firebase (Auth, Firestore, Storage, Hosting)
- **Animations**: GSAP 3.12.2 with ScrollTrigger
- **Fonts**: Google Fonts (Poppins, Inter)

## 📋 Setup Instructions

### 1. Firebase Configuration

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable the following services:
   - Authentication (Email/Password)
   - Firestore Database
   - Storage
   - Hosting

3. Update `js/firebase-config.js` with your Firebase configuration:
   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_AUTH_DOMAIN",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_BUCKET",
       messagingSenderId: "YOUR_SENDER_ID",
       appId: "YOUR_APP_ID"
   };
   ```

### 2. Firestore Collections

The following collections will be created automatically:
- **messages** - Contact form submissions
- **patients** - Patient vital readings
- **users** - Admin user accounts

### 3. Local Development

1. Clone or download this repository
2. Open `index.html` in a browser or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   ```

### 4. Firebase Deployment

1. Install Firebase CLI:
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

4. Deploy to Firebase Hosting:
   ```bash
   firebase deploy
   ```

## 📁 Project Structure

```
hospital-system-care-v2/
├── index.html
├── about.html
├── services.html
├── technology.html
├── contact.html
├── login.html
├── signup.html
├── admin_dashboard.html
├── css/
│   └── styles.css
├── js/
│   ├── firebase-config.js
│   ├── main.js
│   ├── auth.js
│   ├── contact.js
│   └── dashboard.js
├── firebase.json
├── firestore.rules
├── storage.rules
├── firestore.indexes.json
└── README.md
```

## 🎨 Design Features

### Neumorphism Elements
- Soft shadows for depth
- Inset shadows for input fields
- Hover effects with lift animations
- Card-based layouts

### Animations
- GSAP scroll-triggered reveals
- Fade-in animations on page load
- Button hover pulse effects
- Service card lift on hover
- Table row animations in dashboard

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile navigation
- Flexible grid layouts
- Optimized for all screen sizes

## 🔐 Security

- Firebase Authentication for admin access
- Firestore security rules (public write, authenticated read)
- Protected admin dashboard route
- Input sanitization and validation

## 📊 Performance

- Lazy loading ready
- Optimized CSS and JavaScript
- SEO-friendly meta tags
- Core Web Vitals optimization
- Compressed assets ready

## 🚧 Future Enhancements

- Video call integration
- Real medical device API ingestion
- Nurse scheduling system
- Payment integration (M-Pesa, PayPal, Stripe)
- Google Analytics integration

## 📝 License

This project is created for General Hospital's Home Health System.

## 👥 Support

For questions or support, contact:
- Email: info@generalhospital.com
- Phone: (555) 123-4567

---

Built with ❤️ for General Hospital

# hospitalsytemcarev2
