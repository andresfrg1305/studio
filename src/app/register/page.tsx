import { Building } from 'lucide-react';
import { RegisterForm } from '@/components/app/register-form';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center mb-6">
            <Building className="h-8 w-8 text-primary" />
            <span className="ml-3 text-3xl font-bold font-headline">GestionaPH</span>
          </Link>
          <h1 className="text-2xl font-bold font-headline">Crea tu Cuenta de Residente</h1>
          <p className="text-muted-foreground">Completa el formulario para registrarte en la plataforma.</p>
        </div>
        <RegisterForm />
         <p className="px-8 text-center text-sm text-muted-foreground">
            <Link
              href="/login"
              className="underline underline-offset-4 hover:text-primary"
            >
              ¿Ya tienes una cuenta? Inicia sesión
            </Link>
          </p>
      </div>
    </div>
  );
}
