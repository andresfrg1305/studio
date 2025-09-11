"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bell, Car, GanttChartSquare } from "lucide-react";
import { useEffect, useState } from "react";
import type { CommunityProject } from "@/lib/types";

// This data should be fetched from Firebase
const getDashboardData = async (userId: string) => {
    // TODO: Implement firebase fetching
    console.log(`Fetching dashboard data for user: ${userId}`);
    return {
        userSpot: null,
        userAssignment: null,
        unreadNotifications: 0,
        votingProjects: [],
        recentProjects: [],
    }
}


export default function ResidentDashboardPage() {
    const { user } = useAuth();
    
    // State to hold fetched data
    const [userSpot, setUserSpot] = useState<any>(null);
    const [userAssignment, setUserAssignment] = useState<any>(null);
    const [unreadNotifications, setUnreadNotifications] = useState(0);
    const [votingProjects, setVotingProjects] = useState<CommunityProject[]>([]);
    const [recentProjects, setRecentProjects] = useState<CommunityProject[]>([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        if (user) {
            setLoading(true);
            getDashboardData(user.id).then(data => {
                setUserSpot(data.userSpot);
                setUserAssignment(data.userAssignment);
                setUnreadNotifications(data.unreadNotifications);
                setVotingProjects(data.votingProjects);
                setRecentProjects(data.recentProjects);
                setLoading(false);
            });
        }
    }, [user]);


    if (!user || loading) return (
        <div className="flex h-screen items-center justify-center">
            <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
        </div>
    );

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
