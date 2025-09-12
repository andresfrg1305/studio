// server.ts
import { initializeApp, getApps, cert, type App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

let adminApp: App;

if (!getApps().length) {
  const serviceAccountKeyString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

  if (!serviceAccountKeyString) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY is not set in .env.local');
  }

  try {
    const serviceAccount = JSON.parse(serviceAccountKeyString);
    adminApp = initializeApp({
      credential: cert(serviceAccount),
    });
  } catch (error) {
    console.error("Failed to parse or initialize Firebase Admin SDK:", error);
    throw new Error("Could not initialize Firebase Admin SDK. Ensure FIREBASE_SERVICE_ACCOUNT_KEY in .env.local is a valid JSON string.");
  }
} else {
  adminApp = getApps()[0];
}

export const auth = getAuth(adminApp);
export const db = getFirestore(adminApp);
