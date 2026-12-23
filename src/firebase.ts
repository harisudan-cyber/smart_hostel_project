/**
 * Firebase initialization for the Hostel Management System.
 *
 * 1. Go to https://console.firebase.google.com, create a project (or use an existing one).
 * 2. In Project Settings > General > Your apps, add a "Web app" and copy the config values below.
 * 3. In the Firebase console, enable Firestore Database (Build > Firestore Database > Create database).
 * 4. (Optional) Enable Authentication if you want real sign-in later (Build > Authentication).
 *
 * You can either paste your config directly below, or (recommended) put the values in a
 * .env file at the project root using the VITE_FIREBASE_* keys shown, so real keys never
 * get committed to source control.
 *
 * .env example:
 *   VITE_FIREBASE_API_KEY=your_api_key
 *   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
 *   VITE_FIREBASE_PROJECT_ID=your_project_id
 *   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
 *   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
 *   VITE_FIREBASE_APP_ID=your_app_id
 */

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'YOUR_API_KEY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'YOUR_PROJECT.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'YOUR_PROJECT.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_SENDER_ID',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'YOUR_APP_ID'
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
