import { profiles, vehicles } from '@/lib/mock-data';
import { ResidentsClient } from './_components/client';

export default function ResidentsAdminPage() {
  const residents = profiles.filter(p => p.role === 'resident');
  const formattedResidents = residents.map(resident => {
    const residentVehicles = vehicles.filter(v => v.userId === resident.id);
    return {
      ...resident,
      vehicleCount: residentVehicles.length,
      vehicles: residentVehicles.map(v => v.licensePlate).join(', '),
    };
  });

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Residentes</h1>
      <p className="text-muted-foreground">
        Administra la información de contacto, vivienda y vehículos de todos los residentes.
      </p>
      <ResidentsClient data={formattedResidents} />
    </div>
  );
}
