"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Send } from 'lucide-react';
// Mock data is no longer used

const formSchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres.'),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres.'),
  recipient: z.string().default('all'),
});

type NotificationFormValues = z.infer<typeof formSchema>;

export function NotificationForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<NotificationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '', message: '', recipient: 'all' },
  });

  const onSubmit = async (data: NotificationFormValues) => {
    setIsLoading(true);

    // TODO: Implement actual notification sending logic to Firebase
    console.log("Notification data:", data);
    
    await new Promise(resolve => setTimeout(resolve, 500));

    toast({
      title: 'Funcionalidad en Desarrollo',
      description: `La lógica para enviar notificaciones a través de Firebase aún no ha sido implementada.`,
    });
    
    // form.reset();
    setIsLoading(false);
  };

  return (
    <Card>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className="space-y-4 pt-6">
          <div>
            <Label htmlFor="recipient">Destinatario</Label>
            <Select onValueChange={(value) => form.setValue('recipient', value)} defaultValue="all">
              <SelectTrigger id="recipient">
                <SelectValue placeholder="Seleccionar destinatario" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los Residentes</SelectItem>
                <SelectItem value="group-1">Interior 1-4</SelectItem>
                <SelectItem value="group-2">Interior 5-8</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="title">Título</Label>
            <Input id="title" placeholder="Ej: Recordatorio de Pago Administración" {...form.register('title')} />
            {form.formState.errors.title && <p className="text-sm text-destructive mt-1">{form.formState.errors.title.message}</p>}
          </div>
          <div>
            <Label htmlFor="message">Mensaje</Label>
            <Textarea id="message" placeholder="Escribe tu mensaje aquí..." {...form.register('message')} />
            {form.formState.errors.message && <p className="text-sm text-destructive mt-1">{form.formState.errors.message.message}</p>}
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
            Enviar
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
