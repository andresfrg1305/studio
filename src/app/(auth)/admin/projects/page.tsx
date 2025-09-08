"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { communityProjects as initialProjects, projectVotes } from "@/lib/mock-data";
import type { CommunityProject } from '@/lib/types';
import { Users } from "lucide-react";
import { ProjectForm } from './_components/project-form';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ProjectsAdminPage() {
    const [projects, setProjects] = useState<CommunityProject[]>([]);

    useEffect(() => {
        // In a real app, you'd fetch this from a database.
        // For now, we sort the mock data to show newest first.
        setProjects([...initialProjects].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
    }, []);

    const handleProjectCreated = (newProject: CommunityProject) => {
        initialProjects.unshift(newProject); // Add to mock data so it persists across navigation
        setProjects(prevProjects => [newProject, ...prevProjects]);
    };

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
                <ProjectForm onProjectCreated={handleProjectCreated} />
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map(project => {
                    const votes = projectVotes.filter(v => v.projectId === project.id).length;
                    return (
                        <Card key={project.id} className="flex flex-col">
                            <CardHeader>
                                <CardTitle className="line-clamp-2">{project.title}</CardTitle>
                                <CardDescription>Presupuesto: ${project.budget.toLocaleString('es-CO')}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4 flex-grow">
                                <div className="flex justify-between items-center">
                                    <Badge variant={statusVariant[project.status]}>{statusText[project.status]}</Badge>
                                    <Badge variant={priorityVariant[project.priority]}>Prioridad {priorityText[project.priority]}</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-3 h-[60px]">{project.description}</p>
                                {project.status === 'voting' && (
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <Users className="mr-2 h-4 w-4" />
                                        <span>{votes} votos recibidos</span>
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter>
                                <Button variant="outline" className="w-full" asChild>
                                    <Link href={`/admin/projects/${project.id}`}>Ver Detalles</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
