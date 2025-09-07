"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { Profile } from '@/lib/types';
import { profiles } from '@/lib/mock-data';

interface AuthContextType {
  user: Profile | null;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkUser = () => {
      try {
        const storedUserId = localStorage.getItem('userId');
        if (storedUserId) {
          const loggedInUser = profiles.find(p => p.id === storedUserId);
          if (loggedInUser) {
            setUser(loggedInUser);
          } else {
            localStorage.removeItem('userId');
          }
        }
      } catch (error) {
        console.error("Could not access local storage:", error);
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const foundUser = profiles.find(p => p.email === email);
    
    // Hardcoded passwords for demo
    const validAdmin = foundUser?.role === 'admin' && pass === 'admin123';
    const validResident = foundUser?.role === 'resident' && (email === 'residente1@grecoph.com' ? pass === 'residente123' : true);


    if (foundUser && (validAdmin || validResident)) {
      setUser(foundUser);
      localStorage.setItem('userId', foundUser.id);
      setLoading(false);
      return true;
    }
    
    setLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userId');
    router.push('/login');
  };

  const value = { user, login, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
