import { ParkingClient } from './_components/client';
import { parkingAssignments, profiles, vehicles, parkingSpots } from '@/lib/mock-data';

export default function ParkingAdminPage() {
  const formattedAssignments = parkingAssignments.map(assignment => {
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

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Parqueaderos</h1>
      <p className="text-muted-foreground">
        Visualiza, busca y gestiona todas las asignaciones de parqueaderos del conjunto residencial.
      </p>
      <ParkingClient data={formattedAssignments} />
    </div>
  );
}
