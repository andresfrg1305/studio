// src/lib/firebase/server.ts
import * as admin from "firebase-admin";

let app: admin.app.App | null = null;

if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
  if (!admin.apps.length) {
    try {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
      app = admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    } catch (error) {
      console.error("Failed to initialize Firebase Admin SDK", error);
    }
  } else {
    app = admin.app();
  }
}

export const db = app ? admin.firestore() : null;
export const auth = app ? admin.auth() : null;
