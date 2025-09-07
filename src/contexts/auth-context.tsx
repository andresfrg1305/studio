"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { Profile } from '@/lib/types';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

interface AuthContextType {
  user: Profile | null;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (data: Omit<Profile, 'id' | 'role' | 'createdAt'>) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: User | null) => {
      if (firebaseUser) {
        // Fetch user profile from Firestore
        const userDocRef = doc(db, 'profiles', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
           const userProfile = userDoc.data() as Profile;
           // Firestore timestamps need to be converted to JS Date objects
           if (userProfile.createdAt && typeof userProfile.createdAt.toDate === 'function') {
                userProfile.createdAt = userProfile.createdAt.toDate();
           }
           setUser(userProfile);
        } else {
          // This case might happen if a user is created in Auth but their profile isn't in Firestore.
          console.warn("User exists in Auth, but no profile found in Firestore.");
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      // onAuthStateChanged will handle setting the user
      setLoading(false);
      return true;
    } catch (error) {
      console.error("Firebase Login Error:", error);
      setLoading(false);
      return false;
    }
  };

  const register = async (data: Omit<Profile, 'id' | 'role' | 'createdAt'>): Promise<{ success: boolean; error?: string }> => {
    setLoading(true);
    try {
        const { email, ...profileData } = data;
        // The password isn't part of the profile data
        const tempPassword = (profileData as any).password;
        delete (profileData as any).password;

        const userCredential = await createUserWithEmailAndPassword(auth, email, tempPassword);
        const firebaseUser = userCredential.user;

        // Create user profile in Firestore
        const userDocRef = doc(db, 'profiles', firebaseUser.uid);
        await setDoc(userDocRef, {
            ...profileData,
            id: firebaseUser.uid,
            email: email,
            role: 'resident', // All self-registered users are residents
            createdAt: serverTimestamp() // Use server timestamp for consistency
        });

        // Logout the user immediately after registration so they have to log in.
        await signOut(auth);

        setLoading(false);
        return { success: true };
    } catch (error: any) {
        console.error("Firebase Registration Error:", error);
        let errorMessage = 'Ocurrió un error durante el registro.';
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = 'Este correo electrónico ya está en uso.';
        }
        setLoading(false);
        return { success: false, error: errorMessage };
    }
  };


  const logout = async () => {
    try {
      await signOut(auth);
      // onAuthStateChanged will handle setting user to null
      router.push('/login');
    } catch (error) {
      console.error("Firebase Logout Error:", error);
    }
  };

  const value = { user, login, register, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
