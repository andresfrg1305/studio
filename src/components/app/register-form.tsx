"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardFooter, CardHeader } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  fullName: z.string().min(3, 'El nombre completo es requerido.'),
  email: z.string().email({ message: 'Por favor ingresa un email válido.' }),
  password: z.string().min(6, { message: 'La contraseña debe tener al menos 6 caracteres.' }),
  phone: z.string().min(10, 'El teléfono debe tener al menos 10 dígitos.'),
  interiorNumber: z.coerce.number().min(1, 'Selecciona un interior.'),
  houseNumber: z.string().min(1, 'El número de casa es requerido.'),
});

type RegisterFormValues = z.infer<typeof formSchema>;

export function RegisterForm() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      phone: '',
      houseNumber: '',
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    const result = await registerUser(data);
    
    if (result.success) {
      toast({
        title: 'Registro Exitoso',
        description: 'Tu cuenta ha sido creada. Ahora puedes iniciar sesión.',
      });
      router.push('/login');
    } else {
      toast({
        variant: 'destructive',
        title: 'Error de Registro',
        description: result.error || 'No se pudo completar el registro.',
      });
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className="space-y-4 pt-6">
          <div className="grid gap-2">
            <Label htmlFor="fullName">Nombre Completo</Label>
            <Input id="fullName" placeholder="John Doe" disabled={isLoading} {...form.register('fullName')} />
            {form.formState.errors.fullName && <p className="text-sm text-destructive">{form.formState.errors.fullName.message}</p>}
          </div>
           <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" placeholder="residente@email.com" type="email" disabled={isLoading} {...form.register('email')} />
            {form.formState.errors.email && <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input id="password" placeholder="••••••••" type="password" disabled={isLoading} {...form.register('password')} />
            {form.formState.errors.password && <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>}
          </div>
           <div className="grid gap-2">
            <Label htmlFor="phone">Teléfono</Label>
            <Input id="phone" placeholder="3001234567" type="tel" disabled={isLoading} {...form.register('phone')} />
            {form.formState.errors.phone && <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="interiorNumber">Interior</Label>
               <Select onValueChange={(value) => form.setValue('interiorNumber', parseInt(value, 10))} disabled={isLoading}>
                <SelectTrigger id="interiorNumber">
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent>
                  {[...Array(8)].map((_, i) => (
                    <SelectItem key={i + 1} value={`${i + 1}`}>Interior {i + 1}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
               {form.formState.errors.interiorNumber && <p className="text-sm text-destructive">{form.formState.errors.interiorNumber.message}</p>}
            </div>
             <div className="grid gap-2">
              <Label htmlFor="houseNumber">Casa / Apto</Label>
              <Input id="houseNumber" placeholder="101" disabled={isLoading} {...form.register('houseNumber')} />
              {form.formState.errors.houseNumber && <p className="text-sm text-destructive">{form.formState.errors.houseNumber.message}</p>}
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Crear Cuenta
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
