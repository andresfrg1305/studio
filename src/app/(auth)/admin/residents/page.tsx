"use client";

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import type { Profile, Vehicle } from '@/lib/types';
import { vehicles as mockVehicles } from '@/lib/mock-data'; // We can keep using mock vehicles for now
import { ResidentsClient } from './_components/client';
import { Skeleton } from '@/components/ui/skeleton';

export default function ResidentsAdminPage() {
  const [residents, setResidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResidents = async () => {
      setLoading(true);
      const q = query(collection(db, "profiles"), where("role", "==", "resident"));
      const querySnapshot = await getDocs(q);
      const residentsData = querySnapshot.docs.map(doc => doc.data() as Profile);

      const formattedResidents = residentsData.map(resident => {
        const residentVehicles = mockVehicles.filter(v => v.userId === resident.id);
        return {
          ...resident,
          vehicleCount: residentVehicles.length,
          vehicles: residentVehicles.map(v => v.licensePlate).join(', '),
        };
      });

      setResidents(formattedResidents);
      setLoading(false);
    };

    fetchResidents();
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-8 w-2/3" />
        <div className="bg-card p-4 rounded-lg shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <Skeleton className="h-10 w-1/3" />
                <Skeleton className="h-10 w-48" />
            </div>
            <div className="rounded-md border">
                <Skeleton className="h-96 w-full" />
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Residentes</h1>
      <p className="text-muted-foreground">
        Administra la información de contacto, vivienda y vehículos de todos los residentes.
      </p>
      <ResidentsClient data={residents} />
    </div>
  );
}
