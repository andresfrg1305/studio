"use client";

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';
import type { Profile } from '@/lib/types';
import { ParkingClient } from './_components/client';
import { parkingAssignments, vehicles, parkingSpots } from '@/lib/mock-data';
import { Skeleton } from '@/components/ui/skeleton';

export default function ParkingAdminPage() {
  const [formattedAssignments, setFormattedAssignments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfilesAndFormat = async () => {
        setLoading(true);
        const q = query(collection(db, "profiles"), where("role", "==", "resident"));
        const querySnapshot = await getDocs(q);
        const profiles = querySnapshot.docs.map(doc => doc.data() as Profile);

        const assignments = parkingAssignments.map(assignment => {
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
        setFormattedAssignments(assignments);
        setLoading(false);
    }
    fetchProfilesAndFormat();
  }, []);

   if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-8 w-2/3" />
        <div className="bg-card p-4 rounded-lg shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <Skeleton className="h-10 w-1/3" />
                <Skeleton className="h-10 w-96" />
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
      <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Parqueaderos</h1>
      <p className="text-muted-foreground">
        Visualiza, busca y gestiona todas las asignaciones de parqueaderos del conjunto residencial.
      </p>
      <ParkingClient data={formattedAssignments} />
    </div>
  );
}
