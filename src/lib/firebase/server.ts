// server.ts
import { initializeApp, getApps, cert, type App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

let adminApp: App | undefined;
let auth: ReturnType<typeof getAuth> | undefined;
let db: ReturnType<typeof getFirestore> | undefined;

if (!getApps().length) {
  const serviceAccountKeyString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

  if (serviceAccountKeyString) {
    try {
      const serviceAccount = JSON.parse(serviceAccountKeyString);
      adminApp = initializeApp({
        credential: cert(serviceAccount),
      });
    } catch (error) {
      console.error("Failed to parse or initialize Firebase Admin SDK:", error);
      // No lanzar error para que la app pueda iniciar
      // throw new Error("Could not initialize Firebase Admin SDK. Ensure FIREBASE_SERVICE_ACCOUNT_KEY in .env.local is a valid JSON string.");
    }
  } else {
    // console.warn('FIREBASE_SERVICE_ACCOUNT_KEY is not set. Firebase Admin SDK will not be initialized.');
  }
} else {
  adminApp = getApps()[0];
}

if (adminApp) {
  auth = getAuth(adminApp);
  db = getFirestore(adminApp);
}

// Export auth and db, but they might be undefined if initialization failed
export { auth, db };
