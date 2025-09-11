import { ParkingClient } from './_components/client';
import { parkingAssignments, profiles, vehicles, parkingSpots } from '@/lib/mock-data';
import type { ParkingAssignment, Profile, Vehicle, ParkingSpot } from '@/lib/types';
import { format } from 'date-fns';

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

// This function would fetch real data in a production environment
const getParkingData = async (): Promise<AssignmentData[]> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1)); 

    const assignments = parkingAssignments.map(assignment => {
        const user = profiles.find(p => p.id === assignment.userId);
        const vehicle = vehicles.find(v => v.id === assignment.vehicleId);
        const spot = parkingSpots.find(s => s.id === assignment.parkingSpotId);
        return {
        ...assignment,
        userName: user?.fullName || 'N/A',
        userHouse: user?.houseNumber || 'N/A',
        vehiclePlate: vehicle?.licensePlate || 'N/A',
        spotNumber: spot?.spotNumber || 'N/A',
        };
    });
    return assignments.sort((a,b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export default async function ParkingAdminPage() {
  const initialData = await getParkingData();

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Parqueaderos</h1>
      <p className="text-muted-foreground">
        Visualiza, busca y gestiona todas las asignaciones de parqueaderos del conjunto residencial.
      </p>
      <ParkingClient initialData={initialData} />
    </div>
  );
}
