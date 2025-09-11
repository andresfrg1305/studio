
"use client"
import React, { useEffect } from 'react';
import { LoginForm } from '@/components/app/login-form';
import Link from 'next/link';
import { GrecophIcon } from '@/components/app/grecoph-icon';
import { createResident } from '../(auth)/admin/residents/actions';
import { useToast } from '@/hooks/use-toast';


export default function LoginPage() {
  const { toast } = useToast();

  // This useEffect will run only once on the client to create the initial admin user
  useEffect(() => {
    const createInitialAdmin = async () => {
      // We use a flag in localStorage to ensure this runs only once
      if (localStorage.getItem('grecoph_admin_created')) {
        return;
      }
      
      console.log("Attempting to create initial admin...");

      const result = await createResident({
        email: 'admin@grecoph.com',
        password: 'GrecophAdmin123!',
        fullName: 'Administrador Principal',
        houseNumber: 'N/A',
        interiorNumber: 0,
        phone: '0000000000'
      });

      if (result.success) {
        toast({
          title: "Cuenta de Administrador Creada",
          description: "Puedes iniciar sesión con tus nuevas credenciales.",
        });
        localStorage.setItem('grecoph_admin_created', 'true');
      } else if (result.error !== 'Este email ya está registrado.') {
        // We don't show an error if it already exists, but we show others
        toast({
          variant: "destructive",
          title: "Error creando admin",
          description: result.error,
        });
      }
       if (result.error === 'Este email ya está registrado.') {
         console.log("Admin account already exists, skipping creation.");
         localStorage.setItem('grecoph_admin_created', 'true');
       }
    };

    createInitialAdmin();
  }, [toast]);

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center mb-6">
            <GrecophIcon className="h-8 w-8 text-primary" />
            <span className="ml-3 text-3xl font-bold font-headline">Grecoph</span>
          </Link>
          <h1 className="text-2xl font-bold font-headline">Bienvenido de Nuevo</h1>
          <p className="text-muted-foreground">Ingresa tus credenciales para acceder a tu portal.</p>
        </div>
        <LoginForm />
         <p className="px-8 text-center text-sm text-muted-foreground">
            <Link
              href="#"
              className="underline underline-offset-4 hover:text-primary"
            >
              ¿No tienes una cuenta? Contacta al administrador
            </Link>
          </p>
      </div>
    </div>
  );
}
