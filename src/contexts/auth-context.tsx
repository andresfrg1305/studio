"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User as FirebaseAuthUser } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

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

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<Profile | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseAuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        setFirebaseUser(fbUser);
        // Fetch user profile from Firestore
        const docRef = doc(db, "profiles", fbUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const profileData = { id: docSnap.id, ...docSnap.data() } as Profile;
          setUser(profileData);
        } else {
          // Profile doesn't exist, log them out.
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
      const fbUser = userCredential.user;

      const docRef = doc(db, "profiles", fbUser.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const profileData = { id: docSnap.id, ...docSnap.data() } as Profile;
        setUser(profileData);
        setLoading(false);
        return { success: true, user: profileData };
      } else {
        await signOut(auth);
        setLoading(false);
        return { success: false, error: "No se encontró un perfil para este usuario." };
      }
    } catch (error: any) {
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
