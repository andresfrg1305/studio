import { ResidentsClient } from "./_components/client";
import { profiles, vehicles } from "@/lib/mock-data";
import type { Profile } from "@/lib/types";

export type ResidentData = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  interiorNumber: number;
  houseNumber: string;
  vehicleCount: number;
  vehicles: string;
};

// This function processes mock data to simulate fetching from a real API
async function getResidents(): Promise<ResidentData[]> {
  const vehicleMap = new Map<string, string[]>();
  vehicles.forEach(v => {
    if (!vehicleMap.has(v.userId)) {
      vehicleMap.set(v.userId, []);
    }
    vehicleMap.get(v.userId)!.push(v.licensePlate);
  });

  const residentProfiles = profiles.filter(p => p.role === 'resident');

  const rows: ResidentData[] = residentProfiles.map(p => {
    const userVehicles = vehicleMap.get(p.id) ?? [];
    return {
      id: p.id,
      email: p.email,
      fullName: p.fullName,
      phone: p.phone,
      interiorNumber: p.interiorNumber,
      houseNumber: p.houseNumber,
      vehicleCount: userVehicles.length,
      vehicles: userVehicles.join(", "),
    };
  });

  return rows.sort((a, b) => a.fullName.localeCompare(b.fullName));
}


export default async function ResidentsAdminPage() {
  const initialData = await getResidents();
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Residentes</h1>
      <p className="text-muted-foreground">Administra residentes, viviendas y vehículos.</p>
      <ResidentsClient initialData={initialData} />
    </div>
  );
}
