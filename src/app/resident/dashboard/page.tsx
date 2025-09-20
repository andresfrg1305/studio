
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bell, Car, GanttChartSquare } from "lucide-react";
import { profiles, parkingAssignments, parkingSpots, notifications, communityProjects } from "@/lib/mock-data";
import type { CommunityProject } from "@/lib/types";
import { format } from "date-fns";

// This data is now fetched from mock data
const getDashboardData = (userId: string) => {
    const userAssignment = parkingAssignments.find(pa => pa.userId === userId && pa.status === 'active');
    const userSpot = userAssignment ? parkingSpots.find(ps => ps.id === userAssignment.parkingSpotId) : null;
    const unreadNotifications = notifications.filter(n => n.userId === userId && !n.read).length;
    const votingProjects = communityProjects.filter(p => p.status === 'voting');
    const recentProjects = [...communityProjects].sort((a,b) => b.createdAt.getTime() - a.createdAt.getTime());

    return {
        userSpot,
        userAssignment,
        unreadNotifications,
        votingProjects,
        recentProjects,
    }
}


export default function ResidentDashboardPage() {
    const user = profiles.find(p => p.role === 'resident'); // Get a mock resident
    if (!user) return <div>Error: No mock resident found.</div>;

    const { 
        userSpot, 
        userAssignment, 
        unreadNotifications, 
        votingProjects, 
        recentProjects 
    } = getDashboardData(user.id);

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
                        {userSpot && userAssignment ? (
                            <>
                                <p className="text-2xl font-bold">{userSpot.spotNumber}</p>
                                <p className="text-sm text-muted-foreground">Vence el: {format(new Date(userAssignment.endDate), 'dd/MM/yyyy')}</p>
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
                    {recentProjects.length > 0 ? recentProjects.slice(0, 2).map(project => (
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
                    )) : (
                        <p className="text-muted-foreground text-center py-4">No hay proyectos recientes para mostrar.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
