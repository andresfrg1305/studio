
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "gestionaph",
  "appId": "1:387593652697:web:bf022f04dfa9df9c9c31c8",
  "apiKey": "AIzaSyBzXUnfGamjLmgaJPHprhfMp_CCD33LLGM",
  "authDomain": "gestionaph.firebaseapp.com",
  "messagingSenderId": "387593652697"
};

// Initialize Firebase
let app;
let auth;
let db;

if (firebaseConfig.apiKey && firebaseConfig.projectId) {
    app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
} else {
    console.warn("Firebase config not found, features requiring Firebase will not work.");
}


export { auth, db };
