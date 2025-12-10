"use client";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, User } from "firebase/auth";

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
