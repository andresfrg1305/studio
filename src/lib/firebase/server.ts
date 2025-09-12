// server.ts
import { initializeApp, getApps, cert, type App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
let adminApp: App;

if (!getApps().length) {
  if (!serviceAccountKey) {
    console.warn("FIREBASE_SERVICE_ACCOUNT_KEY is not set. Using default credentials for local emulator or cloud environment.");
    adminApp = initializeApp();
  } else {
    try {
      const serviceAccount = JSON.parse(serviceAccountKey);
       adminApp = initializeApp({
        credential: cert(serviceAccount),
      });
    } catch (error) {
      console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY:", error);
      throw new Error("Could not initialize Firebase Admin SDK. Service account key is invalid.");
    }
  }
} else {
  adminApp = getApps()[0];
}


export const auth = getAuth(adminApp);
export const db = getFirestore(adminApp);
