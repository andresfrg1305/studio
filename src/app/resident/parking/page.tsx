
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Car, Calendar, Wallet, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { profiles, parkingAssignments, vehicles, parkingSpots } from "@/lib/mock-data";
import type { ParkingAssignment } from "@/lib/types";
import { format } from "date-fns";

export default function ResidentParkingPage() {
    const user = profiles.find(p => p.role === 'resident'); // Get a mock resident
    const [userAssignments, setUserAssignments] = useState<ParkingAssignment[]>([]);
    const [currentAssignment, setCurrentAssignment] = useState<ParkingAssignment | null>(null);

    useEffect(() => {
        if (user) {
            const allAssignments = parkingAssignments.filter(pa => pa.userId === user.id);
            setUserAssignments(allAssignments.sort((a,b) => b.startDate.getTime() - a.startDate.getTime()));
            setCurrentAssignment(allAssignments.find(pa => pa.status === 'active') || null);
        }
    }, [user]);
    
    if (!user) return null;
    
    const getDetails = (assignment: ParkingAssignment) => {
        const spot = parkingSpots.find(ps => ps.id === assignment.parkingSpotId);
        const vehicle = vehicles.find(v => v.id === assignment.vehicleId);
        return { spot, vehicle };
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Mi Parqueadero</h1>
                <p className="text-muted-foreground">Consulta la información de tu asignación de parqueadero actual e historial.</p>
            </div>

            {currentAssignment ? (
                <Card className="bg-primary text-primary-foreground">
                    <CardHeader>
                        <CardTitle>Asignación Actual</CardTitle>
                        <CardDescription className="text-primary-foreground/80">Tu parqueadero asignado actualmente.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="flex items-center gap-3">
                            <MapPin className="h-8 w-8"/>
                            <div>
                                <p className="text-sm font-medium">Parqueadero</p>
                                <p className="text-2xl font-bold">{getDetails(currentAssignment).spot?.spotNumber}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Car className="h-8 w-8"/>
                            <div>
                                <p className="text-sm font-medium">Vehículo</p>
                                <p className="text-2xl font-bold">{getDetails(currentAssignment).vehicle?.licensePlate}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Calendar className="h-8 w-8"/>
                            <div>
                                <p className="text-sm font-medium">Vigencia</p>
                                <p className="text-lg font-bold">{format(new Date(currentAssignment.endDate), 'dd/MM/yyyy')}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Wallet className="h-8 w-8"/>
                            <div>
                                <p className="text-sm font-medium">Estado de Pago</p>
                                <Badge variant={currentAssignment.paymentStatus === 'paid' ? 'secondary' : 'destructive'} className="text-lg">
                                    {currentAssignment.paymentStatus === 'paid' ? 'Pagado' : 'Pendiente'}
                                </Badge>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardContent className="p-6">
                        <p className="text-center text-muted-foreground">No tienes ninguna asignación de parqueadero activa en este momento.</p>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <CardTitle>Historial de Asignaciones</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Parqueadero</TableHead>
                                <TableHead>Vehículo</TableHead>
                                <TableHead>Desde</TableHead>
                                <TableHead>Hasta</TableHead>
                                <TableHead>Estado Pago</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {userAssignments.length > 0 ? userAssignments.map(assignment => {
                                const { spot, vehicle } = getDetails(assignment);
                                return (
                                <TableRow key={assignment.id}>
                                    <TableCell className="font-medium">{spot?.spotNumber}</TableCell>
                                    <TableCell>{vehicle?.licensePlate}</TableCell>
                                    <TableCell>{format(new Date(assignment.startDate), 'dd/MM/yyyy')}</TableCell>
                                    <TableCell>{format(new Date(assignment.endDate), 'dd/MM/yyyy')}</TableCell>
                                    <TableCell>
                                        <Badge variant={assignment.paymentStatus === 'paid' ? 'default' : 'destructive'}>
                                          {assignment.paymentStatus === 'paid' ? 'Pagado' : 'Pendiente'}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                                )
                            }) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center h-24">No hay historial de asignaciones.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
