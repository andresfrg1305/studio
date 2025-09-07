"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { assessNotificationRelevance, AssessNotificationRelevanceOutput } from '@/ai/flows/intelligent-notifications';
import { profiles, notifications } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Send, Sparkles } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from '@/components/ui/badge';
import type { AppNotification } from '@/lib/types';


const formSchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres.'),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres.'),
  recipient: z.string().default('all'),
});

type NotificationFormValues = z.infer<typeof formSchema>;

export function NotificationForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [relevanceResult, setRelevanceResult] = useState<({ user: typeof profiles[0], result: AssessNotificationRelevanceOutput } | null)[]>([]);
  const [showRelevanceDialog, setShowRelevanceDialog] = useState(false);


  const form = useForm<NotificationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '', message: '', recipient: 'all' },
  });

  const handleCheckRelevance = async () => {
    const { title, message } = form.getValues();
    if (!title || !message) {
      toast({
        variant: 'destructive',
        title: 'Campos incompletos',
        description: 'Por favor, completa el título y el mensaje para verificar la relevancia.',
      });
      return;
    }
    
    setIsChecking(true);
    setRelevanceResult([]);
    // Check against 3 random residents
    const sampleUsers = profiles.filter(p => p.role === 'resident').sort(() => 0.5 - Math.random()).slice(0, 3);
    
    try {
        const results = await Promise.all(sampleUsers.map(async (user) => {
            const result = await assessNotificationRelevance({
                notificationTitle: title,
                notificationMessage: message,
                userProfile: {
                    id: user.id,
                    email: user.email,
                    fullName: user.fullName,
                    role: user.role,
                    phone: user.phone,
                    interiorNumber: user.interiorNumber,
                    houseNumber: user.houseNumber,
                }
            });
            return { user, result };
        }));
        setRelevanceResult(results);
        setShowRelevanceDialog(true);
    } catch (error) {
        console.error("AI Relevance Check Error:", error);
        toast({
            variant: 'destructive',
            title: 'Error de IA',
            description: 'No se pudo verificar la relevancia de la notificación.',
        });
    } finally {
        setIsChecking(false);
    }
  };

  const onSubmit = async (data: NotificationFormValues) => {
    setIsLoading(true);

    const residents = profiles.filter(p => p.role === 'resident');
    let targetResidents = residents;

    if (data.recipient === 'group-1') {
        targetResidents = residents.filter(r => r.interiorNumber >= 1 && r.interiorNumber <= 4);
    } else if (data.recipient === 'group-2') {
        targetResidents = residents.filter(r => r.interiorNumber >= 5 && r.interiorNumber <= 8);
    }

    targetResidents.forEach(resident => {
        const newNotification: AppNotification = {
            id: `notif-${resident.id}-${Date.now()}`,
            userId: resident.id,
            title: data.title,
            message: data.message,
            type: 'general',
            read: false,
            createdAt: new Date(),
        };
        notifications.unshift(newNotification);
    });

    await new Promise(resolve => setTimeout(resolve, 500));

    toast({
      title: 'Notificación Enviada',
      description: `El mensaje "${data.title}" ha sido enviado a ${targetResidents.length} residente(s).`,
    });
    form.reset();
    setIsLoading(false);
  };

  return (
    <>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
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
          <CardFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={handleCheckRelevance} disabled={isChecking}>
              {isChecking ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Verificar con IA
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
              Enviar
            </Button>
          </CardFooter>
        </Card>
      </form>
      
      <AlertDialog open={showRelevanceDialog} onOpenChange={setShowRelevanceDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Análisis de Relevancia por IA</AlertDialogTitle>
            <AlertDialogDescription>
              La IA ha analizado tu mensaje para una muestra de residentes. Aquí están los resultados:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4 max-h-60 overflow-y-auto pr-4">
            {relevanceResult.map((item, index) => item && (
                <div key={index} className="p-3 border rounded-md">
                    <div className="font-semibold flex items-center justify-between">
                        <span>{item.user.fullName} ({item.user.houseNumber})</span>
                        <Badge variant={item.result.isRelevant ? "default" : "destructive"}>
                            {item.result.isRelevant ? 'Relevante' : 'No Relevante'}
                        </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                        <span className="font-medium">Razón:</span> {item.result.reason || 'N/A'}
                    </p>
                </div>
            ))}
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cerrar</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
