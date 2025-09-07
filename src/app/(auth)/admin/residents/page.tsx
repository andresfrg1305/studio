
import { ResidentsClient } from './_components/client';

export default function ResidentsAdminPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Residentes</h1>
      <p className="text-muted-foreground">
        Administra la información de contacto, vivienda y vehículos de todos los residentes.
      </p>
      <ResidentsClient />
    </div>
  );
}
