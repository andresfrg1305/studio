
'use server';

import { z } from 'zod';
import { auth, db } from '@/lib/firebase/server';
import type { ResidentData } from '../_components/client';
import { FieldValue } from 'firebase-admin/firestore';

const formSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(10).max(10),
  houseNumber: z.string().min(1),
  interiorNumber: z.number(),
  licensePlate: z.string().regex(/^[A-Z]{3}-\d{3}$/).optional().or(z.literal('')),
  brand: z.string().optional(),
  model: z.string().optional(),
  color: z.string().optional(),
});

type ResidentFormValues = z.infer<typeof formSchema>;

export async function createResident(
  data: ResidentFormValues
): Promise<{ success: boolean; data?: ResidentData, error?: string; }> {
  const validation = formSchema.safeParse(data);
  if (!validation.success) {
    return { success: false, error: 'Datos del formulario inválidos.' };
  }

  // --- Regla de Negocio: Solo administradores pueden crear residentes. ---
  // En una app real, aquí se verificaría el rol del usuario que hace la llamada.
  // Por ahora, asumimos que solo un admin puede acceder a esta función.

  try {
    // 1. Crear el usuario en Firebase Authentication
    // Se genera una contraseña temporal. El residente debería poder cambiarla.
    const tempPassword = Math.random().toString(36).slice(-8);
    const userRecord = await auth.createUser({
      email: data.email,
      emailVerified: false,
      password: tempPassword,
      displayName: data.fullName,
    });
    
    console.log(`Usuario creado con contraseña temporal: ${tempPassword}`);

    const batch = db.batch();

    // 2. Crear el perfil del residente en Firestore
    const profileRef = db.collection('profiles').doc(userRecord.uid);
    const newProfile = {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        houseNumber: data.houseNumber,
        interiorNumber: data.interiorNumber,
        role: 'resident',
        createdAt: FieldValue.serverTimestamp(),
    };
    batch.set(profileRef, newProfile);


    // 3. Crear el vehículo en Firestore si se proporcionó
    let newVehicle = null;
    if (data.licensePlate && data.brand && data.model && data.color) {
        const vehicleRef = db.collection('vehicles').doc(); // Autogenerar ID
        newVehicle = {
            id: vehicleRef.id,
            userId: userRecord.uid,
            licensePlate: data.licensePlate,
            brand: data.brand,
            model: data.model,
            color: data.color,
            active: true,
        };
        batch.set(vehicleRef, newVehicle);
    }
    
    // Ejecutar todas las operaciones en la base de datos
    await batch.commit();

    // 4. Preparar los datos para devolver al frontend
    const residentDataForClient: ResidentData = {
        id: userRecord.uid,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        houseNumber: data.houseNumber,
        interiorNumber: data.interiorNumber,
        vehicleCount: newVehicle ? 1 : 0,
        vehicles: newVehicle ? newVehicle.licensePlate : '',
    };

    return { success: true, data: residentDataForClient };

  } catch (error: any) {
    console.error('Error al crear residente:', error);
    // Manejar errores comunes de Firebase Auth
    if (error.code === 'auth/email-already-exists') {
        return { success: false, error: 'El correo electrónico ya está en uso.' };
    }
    return { success: false, error: 'Ocurrió un error en el servidor.' };
  }
}
