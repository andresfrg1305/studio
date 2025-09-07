"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { communityProjects, projectQuotes, projectVotes } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Vote, BarChart } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/use-auth";

export default function ResidentProjectsPage() {
    const { user } = useAuth();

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

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Proyectos de la Comunidad</h1>
                <p className="text-muted-foreground">Revisa las propuestas, consulta las cotizaciones y participa en las decisiones de tu comunidad.</p>
            </div>
            {communityProjects.map(project => {
                const quotes = projectQuotes.filter(q => q.projectId === project.id);
                const totalVotes = projectVotes.filter(v => v.projectId === project.id).length;
                const userVote = projectVotes.find(v => v.projectId === project.id && v.userId === user?.id);

                return (
                <Card key={project.id}>
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle>{project.title}</CardTitle>
                                <CardDescription>Presupuesto: ${project.budget.toLocaleString('es-CO')}</CardDescription>
                            </div>
                            <Badge variant={statusVariant[project.status]}>{statusText[project.status]}</Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">{project.description}</p>
                        
                        {project.status === 'voting' && (
                        <div className="space-y-4">
                            <h4 className="font-semibold">Cotizaciones:</h4>
                            {quotes.map(quote => {
                                const quoteVotes = projectVotes.filter(v => v.voteChoice === quote.id).length;
                                const votePercentage = totalVotes > 0 ? (quoteVotes / totalVotes) * 100 : 0;
                                return (
                                <div key={quote.id} className="p-3 border rounded-lg">
                                    <div className="flex justify-between items-center">
                                        <div className="font-medium">{quote.providerName} - ${quote.amount.toLocaleString('es-CO')}</div>
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="sm"><FileText className="mr-2 h-4 w-4"/>Ver PDF</Button>
                                            <Button size="sm" disabled={!!userVote} className="bg-accent text-accent-foreground hover:bg-accent/90">
                                                <Vote className="mr-2 h-4 w-4"/>Votar
                                            </Button>
                                        </div>
                                    </div>
                                    <Progress value={votePercentage} className="mt-2 h-2" />
                                    <p className="text-xs text-muted-foreground mt-1">{quoteVotes} voto(s) ({votePercentage.toFixed(1)}%)</p>
                                </div>
                                )
                            })}
                        </div>
                        )}
                        {userVote && <p className="text-sm text-primary font-medium">Ya has votado en este proyecto.</p>}
                    </CardContent>
                    <CardFooter className="text-xs text-muted-foreground">
                        Publicado el {project.createdAt.toLocaleDateString()}
                        {project.status === 'voting' && ` - Votación cierra el ${project.votingDeadline.toLocaleDateString()}`}
                    </CardFooter>
                </Card>
                )
            })}
        </div>
    )
}
