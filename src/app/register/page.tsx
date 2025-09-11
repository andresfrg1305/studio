
"use client"
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { GrecophIcon } from '@/components/app/grecoph-icon';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createResident } from '@/app/(auth)/admin/residents/actions';


const formSchema = z.object({
  email: z.string().email({ message: 'Por favor ingresa un email válido.' }),
  password: z.string().min(6, { message: 'La contraseña debe tener al menos 6 caracteres.' }),
});

type RegisterFormValues = z.infer<typeof formSchema>;


export default function RegisterAdminPage() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: { email: '', password: '' },
    });

    const onSubmit = async (data: RegisterFormValues) => {
        setIsLoading(true);

        const result = await createResident({
            fullName: `Administrador ${data.email.split('@')[0]}`,
            email: data.email,
            password: data.password,
            phone: '0000000000',
            houseNumber: 'N/A',
            interiorNumber: 0,
        });

        if (result.success) {
            toast({
                title: 'Cuenta de Administrador Creada',
                description: `La cuenta para ${data.email} ha sido creada. Ahora puedes iniciar sesión.`,
            });
            router.push('/login');
        } else {
            toast({
                variant: 'destructive',
                title: 'Error al crear la cuenta',
                description: result.error,
            });
        }

        setIsLoading(false);
    };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center mb-6">
            <GrecophIcon className="h-8 w-8 text-primary" />
            <span className="ml-3 text-3xl font-bold font-headline">Grecoph</span>
          </Link>
          <h1 className="text-2xl font-bold font-headline">Crear Administrador</h1>
          <p className="text-muted-foreground">Este formulario es temporal y se eliminará después del primer uso.</p>
        </div>
        
        <Card>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardHeader>
                    <CardTitle>Registro de Administrador</CardTitle>
                    <CardDescription>Crea tu cuenta de administrador principal.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className="grid gap-2">
                    <Label htmlFor="email">Email de Administrador</Label>
                    <Input
                    id="email"
                    placeholder="tu@email.com"
                    type="email"
                    autoCapitalize="none"
                    autoComplete="email"
                    autoCorrect="off"
                    disabled={isLoading}
                    {...form.register('email')}
                    />
                    {form.formState.errors.email && (
                    <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                    )}
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="password">Contraseña</Label>
                    <Input
                    id="password"
                    placeholder="••••••••"
                    type="password"
                    autoComplete="new-password"
                    disabled={isLoading}
                    {...form.register('password')}
                    />
                    {form.formState.errors.password && (
                    <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
                    )}
                </div>
                </CardContent>
                <CardFooter className="flex flex-col">
                    <Button disabled={isLoading} className="w-full">
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Crear Cuenta
                    </Button>
                     <p className="mt-4 px-8 text-center text-sm text-muted-foreground">
                        ¿Ya tienes una cuenta?{' '}
                        <Link
                        href="/login"
                        className="underline underline-offset-4 hover:text-primary"
                        >
                        Inicia Sesión
                        </Link>
                    </p>
                </CardFooter>
            </form>
        </Card>
      </div>
    </div>
  );
}

