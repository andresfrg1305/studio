import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { communityProjects, projectVotes } from "@/lib/mock-data";
import { PlusCircle, Users } from "lucide-react";

export default function ProjectsAdminPage() {

    const statusVariant = {
        proposal: 'secondary',
        voting: 'default',
        approved: 'default',
        rejected: 'destructive',
    } as const;

    const statusText = {
        proposal: 'Propuesta',
        voting: 'En Votación',
        approved: 'Aprobado',
        rejected: 'Rechazado',
    };

    const priorityVariant = {
        low: 'secondary',
        medium: 'default',
        high: 'destructive'
    } as const;

    const priorityText = {
        low: 'Baja',
        medium: 'Media',
        high: 'Alta'
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">Gestión de Proyectos</h1>
                    <p className="text-muted-foreground">
                        Crea, publica y sigue el progreso de los proyectos de la comunidad.
                    </p>
                </div>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Crear Proyecto
                </Button>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {communityProjects.map(project => {
                    const votes = projectVotes.filter(v => v.projectId === project.id).length;
                    return (
                        <Card key={project.id}>
                            <CardHeader>
                                <CardTitle>{project.title}</CardTitle>
                                <CardDescription>Presupuesto: ${project.budget.toLocaleString('es-CO')}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <Badge variant={statusVariant[project.status]}>{statusText[project.status]}</Badge>
                                    <Badge variant={priorityVariant[project.priority]}>Prioridad {priorityText[project.priority]}</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-3">{project.description}</p>
                                {project.status === 'voting' && (
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <Users className="mr-2 h-4 w-4" />
                                        <span>{votes} votos recibidos</span>
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter>
                                <Button variant="outline" className="w-full">Ver Detalles</Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
