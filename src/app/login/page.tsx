
"use client"
import React from 'react';
import { LoginForm } from '@/components/app/login-form';
import Link from 'next/link';
import { GrecophIcon } from '@/components/app/grecoph-icon';

export default function LoginPage() {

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
         <div className="px-8 text-center text-sm text-muted-foreground space-y-2">
            <p>
                <Link
                href="/register"
                className="underline underline-offset-4 hover:text-primary font-bold text-base"
                >
                Crear Cuenta de Administrador (Temporal)
                </Link>
            </p>
            <p>
                <Link
                href="#"
                className="underline underline-offset-4 hover:text-primary"
                >
                ¿No tienes una cuenta? Contacta al administrador
                </Link>
            </p>
          </div>
      </div>
    </div>
  );
}
