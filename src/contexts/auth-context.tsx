"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { Profile } from '@/lib/types';
import { profiles } from '@/lib/mock-data';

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
    // Check if user is "logged in" from a previous session
    const loggedInUserEmail = localStorage.getItem('loggedInUser');
    if (loggedInUserEmail) {
      const foundUser = profiles.find(p => p.email === loggedInUserEmail);
      if (foundUser) {
        setUser(foundUser);
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    setLoading(true);
    // This is a mock login. In a real app, you'd call an API.
    // We'll just check if the user exists in our mock data.
    // We're ignoring the password for this mock implementation.
    const foundUser = profiles.find(p => p.email === email);
    
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('loggedInUser', foundUser.email);
      setLoading(false);
      return true;
    }

    setLoading(false);
    return false;
  };
  
  const register = async (data: Omit<Profile, 'id' | 'role' | 'createdAt'> & {password: string}): Promise<{ success: boolean; error?: string }> => {
    // This function is now a placeholder as we're not using real registration.
    console.log("Register function called with:", data);
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: false, error: "El registro no está habilitado en este momento." };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('loggedInUser');
    router.push('/login');
  };

  const value = { user, login, register, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
