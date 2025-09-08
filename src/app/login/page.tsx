import { LoginForm } from '@/components/app/login-form';
import Link from 'next/link';

const GrecophIcon = () => (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8 text-primary"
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


export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center mb-6">
            <GrecophIcon />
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
