
"use client";

import { useState } from 'react';
import { communityProjects } from '@/lib/mock-data';
import type { CommunityProject } from '@/lib/types';
import { ProjectForm } from './_components/project-form';
import ProjectsList from "./_components/projects-list";

export default function ProjectsAdminPage() {
    const [projects, setProjects] = useState<CommunityProject[]>([...communityProjects].sort((a,b) => b.createdAt.getTime() - a.createdAt.getTime()));

    const handleProjectCreated = (newProject: CommunityProject) => {
        setProjects(prev => [newProject, ...prev]);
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
            
            <ProjectsList initialProjects={projects} />
        </div>
    );
}
