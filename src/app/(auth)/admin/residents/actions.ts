
"use server";

import { collection, getDocs, addDoc, query, where, Timestamp, doc, writeBatch } from 'firebase/firestore';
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

export async function createResident(data: ResidentFormValues): Promise<{ success: boolean, error?: string }> {
  try {
    // --- Validation Phase ---
    // 1. Check for duplicate house number (if not admin)
    if (data.email !== 'admin@grecoph.com' && data.houseNumber !== 'N/A') {
        const houseQuery = query(collection(db, 'profiles'), where('houseNumber', '==', data.houseNumber));
        const houseSnapshot = await getDocs(houseQuery);
        if (!houseSnapshot.empty) {
            return { success: false, error: 'Esta vivienda ya está registrada.' };
        }
    }

    // 2. Check for duplicate license plate if provided
    if (data.licensePlate) {
      const plateQuery = query(collection(db, 'vehicles'), where('licensePlate', '==', data.licensePlate));
      const plateSnapshot = await getDocs(plateQuery);
      if (!plateSnapshot.empty) {
        return { success: false, error: 'Esta placa de vehículo ya está registrada.' };
      }
    }
    
    // --- User & Profile Creation ---
    const userRole = data.email === 'admin@grecoph.com' ? 'admin' : 'resident';
    let uid: string;
    let userExists = false;

    // 3. Check for existing email in Firebase Auth and get UID
    try {
        const userRecord = await serverAuth.getUserByEmail(data.email);
        uid = userRecord.uid;
        userExists = true;
    } catch (error: any) {
        if (error.code === 'auth/user-not-found') {
            // User doesn't exist, create them
            const newUserRecord = await serverAuth.createUser({
                email: data.email,
                password: data.password,
                displayName: data.fullName,
                disabled: false
            });
            uid = newUserRecord.uid;
        } else {
            throw error; // Re-throw unexpected auth errors
        }
    }

    // 4. Set custom claims for user role (idempotent)
    await serverAuth.setCustomUserClaims(uid, { role: userRole });

    const batch = writeBatch(db);

    // 5. Create resident profile document in Firestore ONLY if it doesn't exist
    const newResidentRef = doc(db, 'profiles', uid);
    const residentDoc = await newResidentRef.get();
    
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


    // 6. Create vehicle document if data is present
    if (data.licensePlate && data.brand && data.model && data.color) {
      const newVehicleRef = doc(collection(db, 'vehicles')); // Auto-generate ID
      batch.set(newVehicleRef, {
        userId: uid,
        licensePlate: data.licensePlate,
        brand: data.brand,
        model: data.model,
        color: data.color,
        active: true,
      });
    }

    // Commit all operations atomically
    await batch.commit();

    return { success: true };

  } catch (error: any) {
    console.error("Error creating resident:", error);
    if (userExists && error.code?.startsWith('auth/')) {
        return { success: true }; // If user existed, and we failed on a user-creation step, it's not a true failure.
    }
    if (error.code) { // Handle known Firebase error codes
        switch (error.code) {
            case 'auth/email-already-exists':
                return { success: false, error: 'Este email ya está registrado.' };
            case 'auth/invalid-password':
                return { success: false, error: 'La contraseña no es válida. Debe tener al menos 6 caracteres.' };
        }
    }
    return { success: false, error: 'Ocurrió un error en el servidor. Por favor, inténtalo de nuevo.' };
  }
}
