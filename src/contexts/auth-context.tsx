"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, type User as FirebaseAuthUser } from "firebase/auth";
import { doc, getDoc, setDoc, collection, query, where, getDocs, limit } from "firebase/firestore";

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

async function promoteToAdminIfNeeded(uid: string, email: string): Promise<Profile> {
    const adminQuery = query(collection(db, "profiles"), where("role", "==", "admin"), limit(1));
    const adminSnapshot = await getDocs(adminQuery);
    const profileRef = doc(db, "profiles", uid);

    if (adminSnapshot.empty) {
        // No admins exist, promote this user
        const newAdminProfile: Profile = {
            id: uid,
            email: email,
            fullName: "Administrador Principal",
            role: 'admin',
            phone: '0000000000',
            interiorNumber: 0,
            houseNumber: "N/A",
            createdAt: new Date(),
        };
        await setDoc(profileRef, newAdminProfile);
        return newAdminProfile;
    } else {
        // Admin exists, just fetch the user's profile
        const docSnap = await getDoc(profileRef);
        if (docSnap.exists()) {
          return { id: docSnap.id, ...docSnap.data() } as Profile;
        } else {
          // This case is unlikely if an admin already exists, but handle it.
          throw new Error("No se encontró un perfil para este usuario.");
        }
    }
}


export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<Profile | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseAuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        setFirebaseUser(fbUser);
        try {
            const profileData = await promoteToAdminIfNeeded(fbUser.uid, fbUser.email!);
            setUser(profileData);
        } catch (error) {
            console.error("Error fetching profile:", error);
            await signOut(auth);
            setUser(null);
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
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      // onAuthStateChanged will handle setting the user
      setLoading(false);
      return { success: true };
    } catch (error: any) {
      // If user does not exist and it's the admin email, try to create it
      if (error.code === 'auth/user-not-found' && email.toLowerCase() === 'admin@grecoph.com') {
         try {
            const adminQuery = query(collection(db, "profiles"), where("role", "==", "admin"), limit(1));
            const adminSnapshot = await getDocs(adminQuery);
            if (adminSnapshot.empty) {
                const newUserCredential = await createUserWithEmailAndPassword(auth, email, pass);
                // onAuthStateChanged will handle the rest
                setLoading(false);
                return { success: true };
            }
         } catch (creationError: any) {
             console.error("Admin Creation Error:", creationError);
             setLoading(false);
             return { success: false, error: "Error al crear la cuenta de administrador." };
         }
      }

      console.error("Firebase Login Error:", error.code, error.message);
      setLoading(false);
      let errorMessage = "Ocurrió un error inesperado.";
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
