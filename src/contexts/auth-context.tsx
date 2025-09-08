"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { Profile } from '@/lib/types';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';

interface AuthContextType {
  user: Profile | null;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (data: Omit<Profile, 'id' | 'role' | 'createdAt'> & {password: string}) => Promise<{ success: boolean; error?: string }>;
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
        const userDocRef = doc(db, 'profiles', firebaseUser.uid);
        let userDoc = await getDoc(userDocRef);

        // Special handling for the admin user to create its profile if it doesn't exist
        if (firebaseUser.email === 'admin@grecoph.com' && !userDoc.exists()) {
            await setDoc(userDocRef, {
                id: firebaseUser.uid,
                email: 'admin@grecoph.com',
                fullName: 'Admin General',
                role: 'admin',
                phone: '3001234567',
                interiorNumber: 1,
                houseNumber: 'Int 1 Casa 01',
                createdAt: new Date()
            });
            userDoc = await getDoc(userDocRef); // Re-fetch the document
        }
        
        if (userDoc.exists()) {
           const userProfile = userDoc.data() as Profile;
           // Firestore timestamps need to be converted to JS Date objects
           const createdAt = userProfile.createdAt as any;
           if (createdAt && typeof createdAt.toDate === 'function') {
                userProfile.createdAt = createdAt.toDate();
           }
           setUser(userProfile);
        } else {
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
      setLoading(false);
      return true;
    } catch (error) {
      console.error("Firebase Login Error:", error);
      setLoading(false);
      return false;
    }
  };

  const register = async (data: Omit<Profile, 'id' | 'role' | 'createdAt'> & {password: string}): Promise<{ success: boolean; error?: string }> => {
    try {
        const { email, password, interiorNumber, houseNumber, ...profileData } = data;

        // Check for duplicate housing
        const profilesRef = collection(db, "profiles");
        const q = query(profilesRef, where("interiorNumber", "==", interiorNumber), where("houseNumber", "==", houseNumber));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            return { success: false, error: 'Esta vivienda ya se encuentra registrada.' };
        }

        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const firebaseUser = userCredential.user;

        const userDocRef = doc(db, 'profiles', firebaseUser.uid);
        await setDoc(userDocRef, {
            ...profileData,
            id: firebaseUser.uid,
            email: email,
            interiorNumber: interiorNumber,
            houseNumber: houseNumber,
            role: 'resident',
            createdAt: new Date()
        });
        
        return { success: true };
    } catch (error: any) {
        console.error("Firebase Registration Error:", error);
        let errorMessage = 'Ocurrió un error durante el registro.';
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = 'Este correo electrónico ya está en uso.';
        }
        return { success: false, error: errorMessage };
    }
  };


  const logout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error("Firebase Logout Error:", error);
    }
  };

  const value = { user, login, register, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
