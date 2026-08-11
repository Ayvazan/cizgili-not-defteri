import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
  Auth,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDemoKey_ReplaceWithYourKey",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "demo.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "demo-project",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "demo.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:123456789:web:demo",
};

// Lazy SSR-safe Auth getter
let authInstance: Auth | null = null;

export const getFirebaseAuth = (): Auth | null => {
  if (typeof window === "undefined") return null;
  if (!authInstance) {
    try {
      const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
      authInstance = getAuth(app);
    } catch (e) {
      console.warn("Firebase App initialization warning:", e);
      return null;
    }
  }
  return authInstance;
};

export const googleProvider = new GoogleAuthProvider();

// Check if valid credentials exist
export const isFirebaseConfigured = (): boolean => {
  const key = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  return Boolean(key && !key.includes("DemoKey") && key.length > 10);
};

// Google Sign-In helper
export const signInWithGoogle = async (): Promise<User | null> => {
  const auth = getFirebaseAuth();
  if (!auth || !isFirebaseConfigured()) {
    throw new Error(
      "Firebase henüz yapılandırılmadı. Lütfen .env.local dosyasına gerçek Firebase API anahtarınızı girin veya Hızlı Demo Girişini kullanın."
    );
  }
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: any) {
    console.error("Firebase Google Sign-In Error:", error);
    throw error;
  }
};

// Sign Out helper
export const signOutUser = async (): Promise<void> => {
  const auth = getFirebaseAuth();
  if (!auth) return;
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Firebase Sign-Out Error:", error);
  }
};

// SSR-safe Auth State Change listener
export const onAuthChange = (callback: (user: User | null) => void) => {
  if (typeof window === "undefined") {
    callback(null);
    return () => {};
  }
  const auth = getFirebaseAuth();
  if (!auth) {
    callback(null);
    return () => {};
  }
  try {
    return onAuthStateChanged(
      auth,
      (user) => callback(user),
      (error) => {
        console.warn("Auth state listener error:", error);
        callback(null);
      }
    );
  } catch (e) {
    console.warn("Failed to subscribe to auth state", e);
    callback(null);
    return () => {};
  }
};
