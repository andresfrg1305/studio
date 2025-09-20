// server.ts
import { initializeApp, getApps, cert, type App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

let adminApp: App | undefined;
let auth: ReturnType<typeof getAuth> | undefined;
let db: ReturnType<typeof getFirestore> | undefined;

const serviceAccountKeyString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

if (serviceAccountKeyString) {
    try {
        const serviceAccount = JSON.parse(serviceAccountKeyString);
        if (!getApps().length) {
            adminApp = initializeApp({
                credential: cert(serviceAccount),
            });
        } else {
            adminApp = getApps()[0];
        }
    } catch (error) {
        console.error("Failed to parse or initialize Firebase Admin SDK:", error);
    }
} else {
    console.warn('FIREBASE_SERVICE_ACCOUNT_KEY is not set in environment variables. Firebase Admin SDK will not be initialized.');
}


if (adminApp) {
  auth = getAuth(adminApp);
  db = getFirestore(adminApp);
}

// Export auth and db, but they might be undefined if initialization failed
export { auth, db };
