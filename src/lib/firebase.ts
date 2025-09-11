
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { createResident } from "@/app/(auth)/admin/residents/actions";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);

// This is a one-time function to ensure the admin user exists.
// It will only run on the server when the application initializes.
if (typeof window === "undefined") {
    const ensureAdminExists = async () => {
        try {
            console.log("Attempting to ensure admin user exists...");
            const result = await createResident({
                email: 'admin@grecoph.com',
                password: 'GrecophAdmin123!',
                fullName: 'Administrador Principal',
                houseNumber: 'N/A',
                interiorNumber: 0,
                phone: '0000000000'
            });
            if (result.success) {
                console.log("Admin user created or already exists.");
            } else if (result.error !== 'Este email ya está registrado.' && result.error !== 'Esta vivienda ya está registrada.') {
                console.error("Critical error ensuring admin exists:", result.error);
            } else {
                 console.log("Admin user already exists, setup is correct.");
            }
        } catch (e) {
            console.error("Exception while ensuring admin exists:", e);
        }
    };
    ensureAdminExists();
}
