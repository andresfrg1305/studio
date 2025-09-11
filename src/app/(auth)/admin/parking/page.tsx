import { ParkingClient } from './_components/client';
import type { ParkingAssignment, Profile, Vehicle, ParkingSpot } from '@/lib/types';

type AssignmentData = {
  id: string;
  userName: string;
  userHouse: string;
  vehiclePlate: string;
  spotNumber: string;
  startDate: Date;
  endDate: Date;
  paymentStatus: 'paid' | 'unpaid';
  status: 'active' | 'expired' | 'cancelled';
  createdAt: Date;
};

// This function will fetch real data from Firebase in a production environment
const getParkingData = async (): Promise<AssignmentData[]> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1)); 
    // TODO: Implement actual data fetching from Firebase
    return [];
}

const getFormData = async (): Promise<{ residentsWithVehicles: (Profile & { vehicles: Vehicle[] })[], availableSpots: ParkingSpot[] }> => {
    await new Promise(resolve => setTimeout(resolve, 1));
    // TODO: Implement actual data fetching from Firebase
    return { residentsWithVehicles: [], availableSpots: [] };
}


export default async function ParkingAdminPage() {
  const initialData = await getParkingData();
  const { residentsWithVehicles, availableSpots } = await getFormData();

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Parqueaderos</h1>
      <p className="text-muted-foreground">
        Visualiza, busca y gestiona todas las asignaciones de parqueaderos del conjunto residencial.
      </p>
      <ParkingClient 
        initialData={initialData} 
        residentsWithVehicles={residentsWithVehicles} 
        availableSpots={availableSpots} 
      />
    </div>
  );
}
