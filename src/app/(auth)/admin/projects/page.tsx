
import type { CommunityProject } from '@/lib/types';
import { ProjectForm } from './_components/project-form';
import ProjectsList from "./_components/projects-list";
import { revalidatePath } from 'next/cache';

const getProjects = async (): Promise<CommunityProject[]> => {
    // TODO: Implement firebase fetching
    await new Promise(resolve => setTimeout(resolve, 1));
    return [];
}

export default async function ProjectsAdminPage() {
    const projects = await getProjects();

    const handleProjectCreated = async () => {
        'use server';
        // This will be handled by the form server action revalidating the path.
        revalidatePath('/admin/projects');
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
