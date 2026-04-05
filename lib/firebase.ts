import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

let app: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;

function getFirebaseApp() {
  if (!app) {
    try {
      const firebaseConfig = {
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "placeholder",
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "placeholder",
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "placeholder",
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "placeholder",
        messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "placeholder",
        appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "placeholder"
      };
      app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    } catch (error) {
      console.error("Firebase initialization error", error);
    }
  }
  return app;
}

export const getFirebaseAuth = () => {
  if (!authInstance) {
    const firebaseApp = getFirebaseApp();
    if (firebaseApp) {
      try {
        authInstance = getAuth(firebaseApp);
      } catch (e) {
        console.error("Auth initialization error", e);
      }
    }
  }
  return authInstance;
};

export const getFirebaseDb = () => {
  if (!dbInstance) {
    const firebaseApp = getFirebaseApp();
    if (firebaseApp) {
      try {
        dbInstance = getFirestore(firebaseApp);
      } catch (e) {
        console.error("Firestore initialization error", e);
      }
    }
  }
  return dbInstance;
};
