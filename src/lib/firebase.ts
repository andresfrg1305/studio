// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "gestionaph",
  "appId": "1:387593652697:web:bf022f04dfa9df9c9c31c8",
  "storageBucket": "gestionaph.firebasestorage.app",
  "apiKey": "AIzaSyBzXUnfGamjLmgaJPHprhfMp_CCD33LLGM",
  "authDomain": "gestionaph.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "387593652697"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
