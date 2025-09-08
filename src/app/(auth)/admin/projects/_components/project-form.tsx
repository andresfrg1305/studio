"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { CommunityProject } from '@/lib/types';
import { Loader2, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';

const formSchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres.'),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  justification: z.string().min(10, 'La justificación es requerida.'),
  priority: z.enum(['low', 'medium', 'high'], { required_error: 'Debes seleccionar una prioridad.' }),
  viability: z.string().min(5, 'La viabilidad es requerida.'),
  budget: z.preprocess(
    (a) => parseFloat(z.string().parse(a)),
    z.number().positive('El presupuesto debe ser un número positivo.')
  ),
});

type ProjectFormValues = z.infer<typeof formSchema>;

interface ProjectFormProps {
  project?: CommunityProject;
  onProjectCreated: (project: CommunityProject) => void;
}

export function ProjectForm({ project, onProjectCreated }: ProjectFormProps) {
  const { toast } = useToast();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: project ? {
      ...project,
      budget: project.budget.toString(),
    } : {
      title: '',
      description: '',
      justification: '',
      priority: 'medium',
      viability: '',
      budget: '0',
    },
  });
  
  const onSubmit = async (data: ProjectFormValues) => {
    if (!user) return;
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

    const newProject: CommunityProject = {
      ...data,
      budget: Number(data.budget),
      id: `project-${Date.now()}`,
      status: 'proposal',
      createdBy: user.id,
      createdAt: new Date(),
      votingDeadline: new Date(), // Placeholder
    };

    onProjectCreated(newProject);

    toast({
      title: 'Proyecto Creado',
      description: `El proyecto "${data.title}" ha sido creado exitosamente.`,
    });
    
    setIsLoading(false);
    setOpen(false);
    form.reset();
  };
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            <PlusCircle className="mr-2 h-4 w-4" />
            Crear Proyecto
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Crear Nuevo Proyecto Comunitario</DialogTitle>
          <DialogDescription>
            Completa el formulario para proponer un nuevo proyecto para la comunidad.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Título del Proyecto</FormLabel>
                        <FormControl>
                            <Input placeholder="Ej: Remodelación Salón Comunal" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Presupuesto Estimado (COP)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="Ej: 35000000" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Descripción Detallada</FormLabel>
                    <FormControl>
                        <Textarea placeholder="Describe en qué consiste el proyecto..." {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="justification"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Justificación</FormLabel>
                    <FormControl>
                        <Textarea placeholder="Explica por qué este proyecto es necesario o beneficioso..." {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Prioridad</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecciona una prioridad" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="low">Baja</SelectItem>
                                <SelectItem value="medium">Media</SelectItem>
                                <SelectItem value="high">Alta</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="viability"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Viabilidad</FormLabel>
                        <FormControl>
                            <Input placeholder="Describe la viabilidad del proyecto" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <DialogFooter>
                <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancelar</Button>
                <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Guardar Proyecto
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
