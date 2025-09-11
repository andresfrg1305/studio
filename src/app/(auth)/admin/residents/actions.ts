
"use server";

import { collection, getDocs, addDoc, query, where, Timestamp, doc, writeBatch, getDoc, setDoc } from 'firebase/firestore';
import { db, auth as serverAuth } from '@/lib/firebase/server'; // Use server-side admin SDK
import type { Profile, Vehicle } from '@/lib/types';
import type { ResidentData } from './_components/client';
import type { ResidentFormValues } from './_components/resident-form';

// Helper to convert Firestore timestamp to Date
const fromTimestamp = (ts: Timestamp | Date): Date => {
  if (ts instanceof Timestamp) {
    return ts.toDate();
  }
  return ts;
};

export async function getResidents(): Promise<ResidentData[]> {
  try {
    const profilesCollection = collection(db, 'profiles');
    const q = query(profilesCollection, where('role', '==', 'resident'));
    const profileSnapshot = await getDocs(q);
    
    if (profileSnapshot.empty) {
      return [];
    }

    const profiles: Profile[] = profileSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: fromTimestamp(doc.data().createdAt),
    } as Profile));

    const vehiclesCollection = collection(db, 'vehicles');
    const vehicleSnapshot = await getDocs(vehiclesCollection);
    const vehicles: Vehicle[] = vehicleSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Vehicle));

    const formattedResidents = profiles.map(resident => {
      const residentVehicles = vehicles.filter(v => v.userId === resident.id);
      return {
        ...resident,
        vehicleCount: residentVehicles.length,
        vehicles: residentVehicles.map(v => v.licensePlate).join(', '),
      };
    });
    
    return formattedResidents.sort((a, b) => a.fullName.localeCompare(b.fullName));

  } catch (error) {
    console.error("Error fetching residents:", error);
    return [];
  }
}

export async function createResident(data: Omit<ResidentFormValues, 'licensePlate' | 'brand' | 'model' | 'color'> & Partial<Pick<ResidentFormValues, 'licensePlate' | 'brand' | 'model' | 'color'>>): Promise<{ success: boolean, error?: string }> {
    const userRole = data.email === 'admin@grecoph.com' || data.email?.endsWith('@greshop.com') ? 'admin' : 'resident';

    try {
        // --- Validation Phase ---
        if (userRole === 'resident') {
            const houseQuery = query(collection(db, 'profiles'), where('houseNumber', '==', data.houseNumber));
            const houseSnapshot = await getDocs(houseQuery);
            if (!houseSnapshot.empty) {
                return { success: false, error: 'Esta vivienda ya está registrada.' };
            }
        }

        if (data.licensePlate) {
            const plateQuery = query(collection(db, 'vehicles'), where('licensePlate', '==', data.licensePlate));
            const plateSnapshot = await getDocs(plateQuery);
            if (!plateSnapshot.empty) {
                return { success: false, error: 'Esta placa de vehículo ya está registrada.' };
            }
        }
    
    // --- User & Profile Creation ---
    let uid: string;
    let isNewUser = false;

    try {
        const userRecord = await serverAuth.getUserByEmail(data.email);
        uid = userRecord.uid;
    } catch (error: any) {
        if (error.code === 'auth/user-not-found') {
            const newUserRecord = await serverAuth.createUser({
                email: data.email,
                password: data.password,
                displayName: data.fullName,
                disabled: false
            });
            uid = newUserRecord.uid;
            isNewUser = true;
        } else {
            console.error("Error checking user in Auth:", error);
            return { success: false, error: 'Error al verificar el usuario en Firebase Authentication.'};
        }
    }

    // Set custom claims for user role (idempotent)
    await serverAuth.setCustomUserClaims(uid, { role: userRole });

    const batch = writeBatch(db);
    const newResidentRef = doc(db, 'profiles', uid);
    
    const residentDoc = await getDoc(newResidentRef);
    if (!residentDoc.exists()) {
        batch.set(newResidentRef, {
            fullName: data.fullName,
            email: data.email,
            phone: data.phone,
            houseNumber: data.houseNumber,
            interiorNumber: data.interiorNumber,
            role: userRole,
            createdAt: Timestamp.now(),
        });
    }

    if (data.licensePlate && data.brand && data.model && data.color) {
      const newVehicleRef = doc(collection(db, 'vehicles'));
      batch.set(newVehicleRef, {
        userId: uid,
        licensePlate: data.licensePlate,
        brand: data.brand,
        model: data.model,
        color: data.color,
        active: true,
      });
    }

    await batch.commit();

    return { success: true };

  } catch (error: any) {
    console.error(`Error in createResident for ${data.email}:`, error);
    let errorMessage = 'Ocurrió un error en el servidor. Por favor, inténtalo de nuevo.';
     if (error.code) {
        switch (error.code) {
            case 'auth/email-already-exists':
                errorMessage = 'Este email ya está en uso. Si eres tú, intenta iniciar sesión.';
                break;
            case 'auth/invalid-password':
                errorMessage = 'La contraseña no es válida. Debe tener al menos 6 caracteres.';
                break;
        }
    }
    return { success: false, error: errorMessage };
  }
}
