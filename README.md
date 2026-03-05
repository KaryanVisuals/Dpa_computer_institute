# 🎓 DPA Computer Institute - Mobile App

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Android%20%26%20iOS-blue" alt="Platform">
  <img src="https://img.shields.io/badge/React%20Native-Expo-red" alt="React Native">
  <img src="https://img.shields.io/badge/Firebase-Backend-orange">
  <img src="https://img.shields.io/badge/License-MIT-green">
</p>

> 📍 **Location:** Khandak, Biharsharif, Bihar | 🎯 **For Students**

---

## 📱 App Overview

DPA Computer Institute ka professional mobile application jo **React Native** aur **Firebase** use karke build kiya gaya hai. Ye app students ke liye designed hai jisme video lectures, quizzes, aur interactive learning shamil hai.

### ✨ Features

| Feature | Description |
|---------|-------------|
| 📺 **Video Lectures** | High-quality video courses cloud storage se stream hote hain |
| 📝 **Online Quiz** | Interactive quizzes with real-time results |
| 🎨 **Professional UI** | Modern aur responsive design |
| ⚡ **Animations** | Smooth transitions aur micro-interactions |
| 📱 **Responsive** | Android, iOS, aur Web ke liye optimized |
| ☁️ **Cloud Storage** | Firebase Cloud Storage se videos aur data manage hoti hai |
| 🔔 **Notifications** | Firebase Cloud Messaging se updates |

---

## 🛠️ Technology Stack

### Frontend

React Native (Expo)
├── javaScript
├── React Navigation
├── Reanimated (Animations)
├── Video Player
└── Responsive UI Components

### Backend

Firebase
├── Firebase Authentication
├── Firebase Firestore (Database)
├── Firebase Cloud Storage
├── Firebase Cloud Messaging
└── Firebase Analytics

---

## 📂 Project Structure

```bash
DPA-Computer-Institute/
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/          # All app screens
│   ├── navigation/       # App navigation
│   ├── services/         # Firebase services
│   ├── context/          # React Context
│   ├── hooks/            # Custom hooks
│   ├── utils/            # Utility functions
│   └── assets/           # Images, fonts, videos
├── App.tsx               # Main app entry
└── firebase.config.js    # Firebase configuration
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Expo CLI
- Firebase Account
- Android Studio / Xcode

### Installation

```bash
# Clone the repository
git clone https://github.com/KaryanVisuals/dpa-computer-institute.git

# Navigate to project
cd dpa-computer-institute

# Install dependencies
npm install

# Start the app
npx expo start
```

### Firebase Setup

1. Firebase Console par jakar nayi project banayein
2. Authentication, Firestore, Storage enable karein
3. `firebase.config.js` mein apna config add karein:

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_BUCKET.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
```

---

## 📱 Screens

- 🏠 **Home Screen** - Latest courses aur updates
- 📚 **Courses** - Available video courses
- 🎬 **Video Player** - Full-screen video with controls
- 📝 **Quiz** - Interactive quizzes
- 📊 **Results** - Quiz performance analytics
- 👤 **Profile** - Student profile aur progress

---

## 🎨 UI/UX Features

- ✅ Responsive design (Mobile, Tablet)
- ✅ Custom animations (React Native Reanimated)
- ✅ Dark/Light theme support
- ✅ Loading states aur skeletons
- ✅ Error handling aur fallbacks

---

## 📸 Screenshots

Add your app screenshots here:


assets/
└── screenshots/
├── home.png
├── courses.png
├── video-player.png
└── quiz.png

---

## 🤝 Contributing

Contributions welcome hain! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

---

## 📝 License

MIT License - © 2024 DPA Computer Institute, Biharsharif

---

## 📞 Contact

- **Institute:** DPA Computer Institute
- **Location:** Khandak, Biharsharif, Bihar
- **Email:** info@dpa.com

---

<p align="center">
  Made with ❤️ for DPA Students
</p>
