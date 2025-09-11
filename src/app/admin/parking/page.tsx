
import { profiles, vehicles, parkingSpots, parkingAssignments } from '@/lib/mock-data';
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

// This function processes mock data to simulate fetching from a real API
const getParkingData = (): AssignmentData[] => {
    return parkingAssignments.map(assignment => {
        const user = profiles.find(p => p.id === assignment.userId);
        const vehicle = vehicles.find(v => v.id === assignment.vehicleId);
        const spot = parkingSpots.find(s => s.id === assignment.parkingSpotId);
        return {
            id: assignment.id,
            userName: user?.fullName || 'N/A',
            userHouse: user?.houseNumber || 'N/A',
            vehiclePlate: vehicle?.licensePlate || 'N/A',
            spotNumber: spot?.spotNumber || 'N/A',
            startDate: assignment.startDate,
            endDate: assignment.endDate,
            paymentStatus: assignment.paymentStatus,
            status: assignment.status,
            createdAt: assignment.createdAt,
        };
    }).sort((a,b) => b.createdAt.getTime() - a.createdAt.getTime());
}

const getFormData = (): { residentsWithVehicles: (Profile & { vehicles: Vehicle[] })[], availableSpots: ParkingSpot[] } => {
    const residentsWithVehicles = profiles
        .filter(p => p.role === 'resident')
        .map(resident => ({
            ...resident,
            vehicles: vehicles.filter(v => v.userId === resident.id && v.active),
        }))
        .filter(resident => resident.vehicles.length > 0);
    
    const availableSpots = parkingSpots.filter(spot => spot.status === 'available');

    return { residentsWithVehicles, availableSpots };
}


export default function ParkingAdminPage() {
  const initialData = getParkingData();
  const { residentsWithVehicles, availableSpots } = getFormData();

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
