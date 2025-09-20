import { ResidentsClient } from "./_components/client";
import type { Profile } from "@/lib/types";
import { db } from "@/lib/firebase/server";

export type ResidentData = Profile & {
  vehicleCount: number;
  vehicles: string; // placas separadas por coma
};

async function getResidents(): Promise<ResidentData[]> {
  // Admin SDK: no pasa por Rules; ideal para páginas de admin.
  const [profilesSnap, vehiclesSnap] = await Promise.all([
    db.collection("profiles").get(),
    db.collection("vehicles").get(),
  ]);

  const vehicles = new Map<string, string[]>();
  vehiclesSnap.forEach((doc) => {
    const v = doc.data() as { userId: string; licensePlate: string };
    if (!vehicles.has(v.userId)) vehicles.set(v.userId, []);
    vehicles.get(v.userId)!.push(v.licensePlate);
  });

  const rows: ResidentData[] = [];
  profilesSnap.forEach((doc) => {
    const p = doc.data() as any;
    const list = vehicles.get(doc.id) ?? [];
    rows.push({
      id: doc.id,
      email: p.email,
      fullName: p.fullName,
      role: p.role,
      phone: p.phone ?? "",
      interiorNumber: p.interiorNumber ?? 0,
      houseNumber: p.houseNumber ?? "",
      createdAt: (p.createdAt?.toDate?.() ?? new Date()),
      vehicleCount: list.length,
      vehicles: list.join(", "),
    });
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
