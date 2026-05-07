"use client";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, User } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";
import type { AppCheck } from "firebase/app-check";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAxk1bjikNTW57l-krY73yLLSAPp-02QFk",
  authDomain: "gamified-learning-platfo-4c09a.firebaseapp.com",
  projectId: "gamified-learning-platfo-4c09a",
  storageBucket: "gamified-learning-platfo-4c09a.firebasestorage.app",
  messagingSenderId: "34572756973",
  appId: "1:34572756973:web:ace254a7abb6084febe9e4",
  measurementId: "G-5B8Q0JBDTX"
};

// Initialize Firebase
export function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

// Initialize Auth
export const auth = getAuth(getFirebaseApp());

// Initialize Analytics (only on client side)
export function initializeAnalytics() {
  if (typeof window !== "undefined") {
    try {
      const analytics = getAnalytics(getFirebaseApp());
      console.log("📊 Firebase Analytics initialized");
      return analytics;
    } catch (error) {
      console.warn("⚠️ Analytics initialization skipped:", error);
    }
  }
}

let appCheckInstance: AppCheck | null = null;

// Initialize App Check with reCAPTCHA v3
export function initializeAppCheckService() {
  if (typeof window !== "undefined") {
    try {
      const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
      if (!siteKey) {
        console.warn("⚠️ reCAPTCHA site key not found. App Check skipped.");
        return null;
      }

      if (appCheckInstance) {
        return appCheckInstance;
      }

      const currentDomain = window.location.hostname;
      const isLocalDevelopment = ["localhost", "127.0.0.1", "0.0.0.0"].includes(currentDomain);
      const debugToken = process.env.NEXT_PUBLIC_FIREBASE_APPCHECK_DEBUG_TOKEN?.trim();
      const isAppCheckEnabled =
        process.env.NODE_ENV === "production" ||
        process.env.NEXT_PUBLIC_ENABLE_APP_CHECK === "true" ||
        Boolean(debugToken);

      if (!isAppCheckEnabled || (isLocalDevelopment && !debugToken && process.env.NEXT_PUBLIC_ENABLE_APP_CHECK !== "true")) {
        console.info("🛡️ Firebase App Check skipped for local development");
        return null;
      }

      if (debugToken) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (self as any).FIREBASE_APPCHECK_DEBUG_TOKEN = debugToken === "true" ? true : debugToken;
      }

      appCheckInstance = initializeAppCheck(getFirebaseApp(), {
        provider: new ReCaptchaV3Provider(siteKey),
        isTokenAutoRefreshEnabled: true
      });
      console.log("🛡️ Firebase App Check initialized (reCAPTCHA v3)");
      console.log(`✅ App Check enabled for domain: ${currentDomain}`);
      return appCheckInstance;
    } catch (error) {
      console.warn("⚠️ App Check initialization skipped:", error);
      return null;
    }
  }

  return null;
}

// Initialize services on app load
if (typeof window !== "undefined") {
  initializeAnalytics();
  initializeAppCheckService();
}

// ✅ Firebase initialized (Production mode)
console.log("🔥 Firebase initialized successfully");

export async function signInWithGoogleAndGetIdToken(): Promise<string> {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const idToken = await result.user.getIdToken();
    return idToken;
  } catch (error) {
    console.error("Firebase Auth Error:", error);
    throw error;
  }
}
