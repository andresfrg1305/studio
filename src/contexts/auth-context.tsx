"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, type User as FirebaseAuthUser } from "firebase/auth";
import { doc, getDoc, setDoc, collection, query, where, getDocs, limit, Timestamp } from "firebase/firestore";

import type { Profile } from '@/lib/types';
import { auth, db } from '@/lib/firebase';


interface AuthContextType {
  user: Profile | null;
  firebaseUser: FirebaseAuthUser | null;
  login: (email: string, pass: string) => Promise<{ success: boolean; user?: Profile; error?: string }>;
  logout: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

async function getProfile(uid: string): Promise<Profile | null> {
    const profileRef = doc(db, "profiles", uid);
    const docSnap = await getDoc(profileRef);
    if (docSnap.exists()) {
        const data = docSnap.data();
        // Convert Firestore Timestamps to Date objects
        const profile: Profile = {
            id: docSnap.id,
            email: data.email,
            fullName: data.fullName,
            role: data.role,
            phone: data.phone,
            interiorNumber: data.interiorNumber,
            houseNumber: data.houseNumber,
            createdAt: (data.createdAt as Timestamp).toDate(),
        };
        return profile;
    }
    return null;
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<Profile | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseAuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setLoading(true);
      if (fbUser) {
        setFirebaseUser(fbUser);
        try {
            let profile = await getProfile(fbUser.uid);

            // If profile doesn't exist, check if we need to create an admin
            if (!profile && (fbUser.email === 'admin@grecoph.com' || fbUser.email === 'admin@greshop.com')) {
                const adminQuery = query(collection(db, "profiles"), where("role", "==", "admin"), limit(1));
                const adminSnapshot = await getDocs(adminQuery);
                
                // Only create a new profile if no OTHER admin exists
                if (adminSnapshot.empty) {
                    console.log("No admin profile found, creating one for the new user.");
                    const newAdminProfile: Omit<Profile, 'id'> = {
                        email: fbUser.email!,
                        fullName: "Administrador Principal",
                        role: 'admin',
                        phone: '0000000000',
                        interiorNumber: 0,
                        houseNumber: "N/A",
                        createdAt: new Date(),
                    };
                    await setDoc(doc(db, "profiles", fbUser.uid), newAdminProfile);
                    profile = { id: fbUser.uid, ...newAdminProfile };
                }
            }
            setUser(profile);

        } catch (error) {
            console.error("Error fetching or creating profile:", error);
            await signOut(auth);
            setUser(null);
            setFirebaseUser(null);
        }
      } else {
        setFirebaseUser(null);
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string): Promise<{ success: boolean; user?: Profile; error?: string }> => {
    setLoading(true);
    const normalizedEmail = email.toLowerCase();
    
    // Special case for the first admin login.
    if (normalizedEmail === 'admin@grecoph.com' || normalizedEmail === 'admin@greshop.com') {
        try {
            const adminQuery = query(collection(db, 'profiles'), where('role', '==', 'admin'));
            const adminSnapshot = await getDocs(adminQuery);

            if (adminSnapshot.empty) {
                // If no admin exists in DB, we try to create an auth account.
                try {
                    console.log("No admins in DB, attempting to create Auth user...");
                    await createUserWithEmailAndPassword(auth, normalizedEmail, pass);
                    // The onAuthStateChanged listener will handle creating the DB profile and logging in.
                    // We can just wait for the state change to complete.
                     await new Promise(resolve => setTimeout(resolve, 2000)); // Give listener time to run
                    return { success: true };
                } catch (creationError: any) {
                    if (creationError.code !== 'auth/email-already-exists') {
                        console.error("Admin Auth Creation Error:", creationError);
                        setLoading(false);
                        return { success: false, error: 'Error crítico al crear la cuenta de administrador.' };
                    }
                    // If it already exists, that's fine, we fall through to the standard login.
                    console.log("Admin auth user already exists, proceeding to login.");
                }
            }
        } catch (dbError) {
            console.error("Error checking for admin in DB:", dbError);
            setLoading(false);
            return { success: false, error: 'Error al verificar la base de datos.' };
        }
    }

    // Standard login for all users.
    try {
        await signInWithEmailAndPassword(auth, normalizedEmail, pass);
        // onAuthStateChanged will handle setting the user state.
        return { success: true };
    } catch (error: any) {
        console.error("Firebase Login Error:", error.code, error.message);
        let errorMessage = 'Ocurrió un error inesperado.';
        switch (error.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                errorMessage = 'El email o la contraseña son incorrectos.';
                break;
            case 'auth/too-many-requests':
                errorMessage = 'Demasiados intentos de inicio de sesión. Inténtalo más tarde.';
                break;
        }
        setLoading(false);
        return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setFirebaseUser(null);
    router.push('/login');
  };

  const value = { user, firebaseUser, login, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
