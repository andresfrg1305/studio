import { ResidentsClient } from './_components/client';
import { getResidents } from './actions';

export const revalidate = 0; // Force dynamic rendering & refetch on every request

export default async function ResidentsAdminPage() {
  const initialData = await getResidents();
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
