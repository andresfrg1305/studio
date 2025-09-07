
import { ParkingClient } from './_components/client';

export default function ParkingAdminPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Parqueaderos</h1>
      <p className="text-muted-foreground">
        Visualiza, busca y gestiona todas las asignaciones de parqueaderos del conjunto residencial.
      </p>
      <ParkingClient />
    </div>
  );
}
