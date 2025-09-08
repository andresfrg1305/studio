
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
import { Input } from '@/components/ui/input';
import type { Profile, Vehicle } from '@/lib/types';
import { Loader2, PlusCircle, Car, ChevronDown, ChevronUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { profiles, vehicles } from '@/lib/mock-data';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  fullName: z.string().min(3, 'El nombre completo es requerido.'),
  email: z.string().email('Debe ser un email válido.'),
  phone: z.string().min(10, 'El teléfono debe tener 10 dígitos.').max(10, 'El teléfono debe tener 10 dígitos.'),
  houseNumber: z.string().min(1, 'La vivienda es requerida.'),
  interiorNumber: z.preprocess(
    (a) => parseInt(z.string().parse(a), 10),
    z.number().min(1, 'El interior debe ser mayor a 0.')
  ),
  // Vehicle fields are optional, but if one is filled, others might be required
  licensePlate: z.string().optional(),
  brand: z.string().optional(),
  model: z.string().optional(),
  color: z.string().optional(),
}).refine(data => {
    // If license plate is present, all other vehicle fields must be present
    if (data.licensePlate) {
        return !!data.brand && !!data.model && !!data.color;
    }
    return true;
}, {
    message: 'Si agregas una placa, debes completar todos los campos del vehículo.',
    path: ['licensePlate'], // Point error to the first vehicle field
});

type ResidentFormValues = z.infer<typeof formSchema>;

interface ResidentFormProps {
  resident?: Profile;
  onResidentCreated: (resident: Profile) => void;
}

export function ResidentForm({ resident, onResidentCreated }: ResidentFormProps) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isVehicleSectionOpen, setIsVehicleSectionOpen] = useState(false);

  const form = useForm<ResidentFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: resident || {
      fullName: '',
      email: '',
      phone: '',
      houseNumber: '',
      interiorNumber: 1,
      licensePlate: '',
      brand: '',
      model: '',
      color: '',
    },
  });
  
  const onSubmit = async (data: ResidentFormValues) => {
    setIsLoading(true);

    // --- Validations ---
    if (profiles.some(p => p.houseNumber.toLowerCase() === data.houseNumber.toLowerCase())) {
        form.setError('houseNumber', { message: 'Esta vivienda ya está registrada.' });
        setIsLoading(false);
        return;
    }
    if (data.licensePlate && vehicles.some(v => v.licensePlate.toLowerCase() === data.licensePlate?.toLowerCase())) {
        form.setError('licensePlate', { message: 'Esta placa ya está registrada.' });
        setIsLoading(false);
        return;
    }
     if (data.licensePlate && vehicles.some(v => v.userId === resident?.id)) {
        toast({
            variant: 'destructive',
            title: 'Error de Validación',
            description: 'Este residente ya tiene un vehículo asignado.',
        });
        setIsLoading(false);
        return;
    }


    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

    const newResident: Profile = {
      id: `resident-${Date.now()}`,
      role: 'resident',
      createdAt: new Date(),
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      houseNumber: data.houseNumber,
      interiorNumber: data.interiorNumber,
    };
    
    // Add to profiles mock data
    profiles.push(newResident);
    
    // If vehicle data is present, create it
    if (data.licensePlate && data.brand && data.model && data.color) {
        const newVehicle: Vehicle = {
            id: `vehicle-${Date.now()}`,
            userId: newResident.id,
            licensePlate: data.licensePlate,
            brand: data.brand,
            model: data.model,
            color: data.color,
            active: true,
        };
        vehicles.push(newVehicle);
    }


    onResidentCreated(newResident);

    toast({
      title: 'Residente Creado',
      description: `El residente ${data.fullName} ha sido añadido.`,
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
            Crear Residente
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Crear Nuevo Residente</DialogTitle>
          <DialogDescription>
            Completa el formulario para registrar un nuevo residente y opcionalmente su vehículo.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre Completo</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: Carolina Soto" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="ejemplo@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Teléfono</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="3001234567" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="interiorNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Interior / Torre</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Ej: 5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="houseNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Casa / Apto</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: Int 5 Casa 101" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Separator />
            
            <Collapsible open={isVehicleSectionOpen} onOpenChange={setIsVehicleSectionOpen}>
                <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="w-full justify-between px-2">
                        <div className="flex items-center gap-2">
                            <Car className="h-5 w-5" />
                            <span>Añadir Vehículo (Opcional)</span>
                        </div>
                        {isVehicleSectionOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-4 pt-4">
                    <FormField
                        control={form.control}
                        name="licensePlate"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Placa</FormLabel>
                            <FormControl>
                                <Input placeholder="ABC-123" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FormField
                            control={form.control}
                            name="brand"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Marca</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: Renault" {...field} />
                                </FormControl>
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="model"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Modelo</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: Sandero" {...field} />
                                </FormControl>
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="color"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Color</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: Rojo" {...field} />
                                </FormControl>
                            </FormItem>
                            )}
                        />
                    </div>
                </CollapsibleContent>
            </Collapsible>

            <DialogFooter className="pt-4">
                <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancelar</Button>
                <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Guardar Residente
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

    