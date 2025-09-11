
"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User as FirebaseAuthUser } from "firebase/auth";
import { doc, getDoc, Timestamp } from "firebase/firestore";

import type { Profile } from '@/lib/types';
import { auth, db } from '@/lib/firebase';

interface AuthContextType {
  user: Profile | null;
  firebaseUser: FirebaseAuthUser | null;
  login: (email: string, pass: string) => Promise<{ success: boolean; user?: Profile, error?: string }>;
  logout: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

async function getProfile(uid: string): Promise<Profile | null> {
    const profileRef = doc(db, "profiles", uid);
    try {
        const docSnap = await getDoc(profileRef);
        if (docSnap.exists()) {
            const data = docSnap.data();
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
    } catch (error) {
        console.error("Error fetching profile:", error);
        return null;
    }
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
        const profile = await getProfile(fbUser.uid);
        setUser(profile);
      } else {
        setFirebaseUser(null);
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string): Promise<{ success: boolean; user?: Profile, error?: string }> => {
    setLoading(true);
    const normalizedEmail = email.toLowerCase();
    
    try {
      const userCredential = await signInWithEmailAndPassword(auth, normalizedEmail, pass);
      const profile = await getProfile(userCredential.user.uid);

      if (!profile) {
          await signOut(auth);
          setLoading(false);
          return { success: false, error: 'Perfil de usuario no encontrado.' };
      }
      
      setUser(profile);
      setFirebaseUser(userCredential.user);
      setLoading(false);
      return { success: true, user: profile };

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
