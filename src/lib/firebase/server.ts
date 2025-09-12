// server.ts
import { initializeApp, getApps, cert, type App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
let adminApp: App;

if (!getApps().length) {
  if (!serviceAccountKey) {
    console.warn("FIREBASE_SERVICE_ACCOUNT_KEY is not set. Using default credentials for local emulator or cloud environment.");
    // Initialize without credentials, useful for emulators or service accounts in the environment
    adminApp = initializeApp();
  } else {
    try {
      // The service account key from the .env file is a stringified JSON. It needs to be parsed.
      const serviceAccount = JSON.parse(serviceAccountKey);
       adminApp = initializeApp({
        credential: cert(serviceAccount),
      });
    } catch (error) {
      console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY. Ensure it is a valid JSON string.", error);
      // Fallback or throw an error to prevent the app from running with a misconfiguration.
      throw new Error("Could not initialize Firebase Admin SDK. Service account key is invalid or malformed.");
    }
  }
} else {
  adminApp = getApps()[0];
}


export const auth = getAuth(adminApp);
export const db = getFirestore(adminApp);
