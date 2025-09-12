
// server.ts
import { initializeApp, getApps, cert, type App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const serviceAccountKeyString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
let adminApp: App;

if (!getApps().length) {
  if (!serviceAccountKeyString) {
    console.warn("FIREBASE_SERVICE_ACCOUNT_KEY is not set. Using default credentials for local emulator or cloud environment.");
    adminApp = initializeApp();
  } else {
    try {
      // The key is already a stringified JSON, so we parse it.
      const serviceAccount = JSON.parse(serviceAccountKeyString);
       adminApp = initializeApp({
        credential: cert(serviceAccount),
      });
    } catch (error) {
      console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY. Ensure it is a valid JSON string.", error);
      throw new Error("Could not initialize Firebase Admin SDK. Service account key is invalid or malformed.");
    }
  }
} else {
  adminApp = getApps()[0];
}


export const auth = getAuth(adminApp);
export const db = getFirestore(adminApp);
