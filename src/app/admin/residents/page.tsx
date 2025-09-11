
import { profiles, vehicles } from '@/lib/mock-data';
import { ResidentsClient } from './_components/client';
import type { ResidentData } from './_components/client';

const getResidents = (): ResidentData[] => {
  const formattedResidents = profiles.map(resident => {
    const residentVehicles = vehicles.filter(v => v.userId === resident.id);
    return {
      ...resident,
      vehicleCount: residentVehicles.length,
      vehicles: residentVehicles.map(v => v.licensePlate).join(', '),
    };
  });
  return formattedResidents.sort((a, b) => a.fullName.localeCompare(b.fullName));
};

export default function ResidentsAdminPage() {
  const initialData = getResidents();
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Residentes</h1>
      <p className="text-muted-foreground">
        Administra la información de contacto, vivienda y vehículos de todos los residentes.
      </p>
      <ResidentsClient initialData={initialData} />
    </div>
  );
}
