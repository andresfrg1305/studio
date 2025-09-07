"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { communityProjects, notifications, parkingAssignments, parkingSpots, projectVotes } from "@/lib/mock-data";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bell, Car, GanttChartSquare } from "lucide-react";

export default function ResidentDashboardPage() {
    const { user } = useAuth();

    if (!user) return null;

    const userAssignment = parkingAssignments.find(pa => pa.userId === user.id);
    const userSpot = userAssignment ? parkingSpots.find(ps => ps.id === userAssignment.parkingSpotId) : null;
    const unreadNotifications = notifications.filter(n => n.userId === user.id && !n.read).length;
    const votingProjects = communityProjects.filter(p => p.status === 'voting' && !projectVotes.find(v => v.projectId === p.id && v.userId === user.id));

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Bienvenido, {user.fullName.split(' ')[0]}</h1>
                <p className="text-muted-foreground">Aquí tienes un resumen de tu actividad reciente.</p>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Car className="text-primary"/> Mi Parqueadero
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {userSpot ? (
                            <>
                                <p className="text-2xl font-bold">{userSpot.spotNumber}</p>
                                <p className="text-sm text-muted-foreground">Vence el: {userAssignment?.endDate.toLocaleDateString()}</p>
                            </>
                        ) : (
                            <p className="text-muted-foreground">No tienes un parqueadero asignado actualmente.</p>
                        )}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <GanttChartSquare className="text-primary"/> Proyectos en Votación
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">{votingProjects.length}</p>
                        <p className="text-sm text-muted-foreground">proyectos esperan tu voto.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                           <Bell className="text-primary"/> Notificaciones
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                       <p className="text-2xl font-bold">{unreadNotifications}</p>
                       <p className="text-sm text-muted-foreground">notificaciones sin leer.</p>
                    </CardContent>
                </Card>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Proyectos Recientes</CardTitle>
                    <CardDescription>Estos son los últimos proyectos publicados para la comunidad.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {communityProjects.slice(0, 2).map(project => (
                        <div key={project.id} className="flex items-center justify-between p-3 rounded-lg border">
                           <div>
                             <h3 className="font-semibold">{project.title}</h3>
                             <p className="text-sm text-muted-foreground">{project.status === 'voting' ? 'Votación abierta' : 'Nuevo proyecto'}</p>
                           </div>
                           <Button asChild variant="outline" size="sm">
                               <Link href="/resident/projects">
                                   Ver proyecto <ArrowRight className="ml-2 h-4 w-4" />
                               </Link>
                           </Button>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    )
}
