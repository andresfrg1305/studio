"use client";

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { AppSidebar } from '@/components/app/app-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { UserNav } from '@/components/app/user-nav';
import { Button } from '@/components/ui/button';
import { Menu, Search } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return; // Wait until loading is false

    if (!user) {
      // If there's no user, redirect to login
      if (pathname !== '/login' && pathname !== '/register') {
        router.push('/login');
      }
    } else {
      // If there is a user, redirect to the correct dashboard if they land on a public page
      const targetDashboard = user.role === 'admin' ? '/admin/dashboard' : '/resident/dashboard';
      if (pathname === '/login' || pathname === '/register') {
         router.push(targetDashboard);
      }
    }
  }, [user, loading, router, pathname]);

  if (loading || !user) {
    // Show a loader while checking auth status, but allow children (login page) to render if no user
    return (
        <>
            {pathname === '/login' || pathname === '/register' ? (
                children
            ) : (
                <div className="flex h-screen items-center justify-center">
                    <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
                </div>
            )}
        </>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar user={user} />
        <div className="flex flex-col flex-1">
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
            <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                    type="search"
                    placeholder="Buscar..."
                    className="w-full appearance-none bg-background pl-8 shadow-none md:w-2/3 lg:w-1/3 h-9 rounded-md border border-input"
                />
            </div>
            <UserNav />
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 bg-muted/40">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
