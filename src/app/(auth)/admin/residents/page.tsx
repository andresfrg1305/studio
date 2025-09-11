import { ResidentsClient } from './_components/client';
import { profiles, vehicles as mockVehicles } from '@/lib/mock-data';

type ResidentData = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  interiorNumber: number;
  houseNumber: string;
  vehicleCount: number;
  vehicles: string;
};

const getResidentsData = async (): Promise<ResidentData[]> => {
    await new Promise(resolve => setTimeout(resolve, 1)); 

    const residentsData = profiles.filter(p => p.role === 'resident');

    const formattedResidents = residentsData.map(resident => {
        const residentVehicles = mockVehicles.filter(v => v.userId === resident.id);
        return {
          ...resident,
          vehicleCount: residentVehicles.length,
          vehicles: residentVehicles.map(v => v.licensePlate).join(', '),
        };
    });
    
    return formattedResidents.sort((a, b) => a.fullName.localeCompare(b.fullName));
}

export default async function ResidentsAdminPage() {
  const initialData = await getResidentsData();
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
