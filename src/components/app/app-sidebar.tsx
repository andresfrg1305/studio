"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Car, GanttChartSquare, Users, Bell, LogOut, Settings } from 'lucide-react';
import type { Profile } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '../ui/button';

const GrecophIcon = () => (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="h-6 w-6 text-primary"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title>Grecoph Logo</title>
      <path d="M4 21V3a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v18" />
      <path d="M9 15V9h4.5a2.5 2.5 0 1 1 0 5H9" />
      <path d="m9 15 2 2 4-4" />
    </svg>
);


interface AppSidebarProps {
  user: Profile;
}

const adminNavItems = [
  { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/parking', icon: Car, label: 'Parqueaderos' },
  { href: '/admin/projects', icon: GanttChartSquare, label: 'Proyectos' },
  { href: '/admin/residents', icon: Users, label: 'Residentes' },
  { href: '/admin/notifications', icon: Bell, label: 'Notificaciones' },
];

const residentNavItems = [
  { href: '/resident/dashboard', icon: LayoutDashboard, label: 'Mi Dashboard' },
  { href: '/resident/parking', icon: Car, label: 'Mi Parqueadero' },
  { href: '/resident/projects', icon: GanttChartSquare, label: 'Proyectos' },
  { href: '/resident/notifications', icon: Bell, label: 'Mis Notificaciones' },
];

export function AppSidebar({ user }: AppSidebarProps) {
  const pathname = usePathname();
  const { logout } = useAuth();
  const navItems = user.role === 'admin' ? adminNavItems : residentNavItems;

  return (
    <div className="hidden border-r bg-card md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <GrecophIcon />
            <span className="">Grecoph</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-4 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${
                  pathname.startsWith(item.href) && item.href !== '/admin/dashboard' && item.href !== '/resident/dashboard' || pathname === item.href ? 'bg-muted text-primary' : 'text-muted-foreground'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4">
            <div className="border-t pt-4">
                <Link
                    href="#"
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                    >
                    <Settings className="h-4 w-4" />
                    Configuración
                </Link>
                <Button
                    variant="ghost"
                    onClick={logout}
                    className="flex w-full items-center justify-start gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                    >
                    <LogOut className="h-4 w-4" />
                    Cerrar Sesión
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
