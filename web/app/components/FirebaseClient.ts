"use client";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, User } from "firebase/auth";
import { connectAuthEmulator } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAxk1bjikNTW57l-krY73yLLSAPp-02QFk",
  authDomain: "gamified-learning-platfo-4c09a.firebaseapp.com",
  projectId: "gamified-learning-platfo-4c09a",
  storageBucket: "gamified-learning-platfo-4c09a.firebasestorage.app",
  messagingSenderId: "34572756973",
  appId: "1:34572756973:web:ace254a7abb6084febe9e4",
  measurementId: "G-5B8Q0JBDTX"
};

export function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export const auth = getAuth(getFirebaseApp());

// ✅ Connect to Firebase Emulator in development
if (typeof window !== "undefined") {
  const isDevelopment = process.env.NODE_ENV === "development";
  const isLocalhost = 
    window.location.hostname === "localhost" || 
    window.location.hostname === "127.0.0.1";

  if (isDevelopment && isLocalhost) {
    try {
      connectAuthEmulator(auth, "http://localhost:9099", { 
        disableWarnings: true 
      });
      console.log("🔥 Firebase Emulator connected (port 9099)");
    } catch (error: any) {
      // Emulator already connected or not running
      if (!error.message?.includes("already connected")) {
        console.warn("⚠️ Firebase Emulator not available, using production Firebase");
      }
    }
  }
}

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
