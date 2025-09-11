
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, GanttChartSquare, Users, Wallet } from "lucide-react";
import { profiles, communityProjects, parkingAssignments, parkingSpots } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  const totalResidents = profiles.filter(p => p.role === 'resident').length;
  const activeProjects = communityProjects.filter(p => p.status === 'proposal' || p.status === 'voting').length;
  const occupiedSpots = parkingSpots.filter(p => p.status === 'occupied').length;
  const unpaidAssignments = parkingAssignments.filter(a => a.paymentStatus === 'unpaid' && a.status === 'active').length;

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard de Administrador</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Residentes
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalResidents}</div>
            <p className="text-xs text-muted-foreground">
              {profiles.length} perfiles en total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Parqueaderos Ocupados
            </CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{occupiedSpots} / {parkingSpots.length}</div>
            <p className="text-xs text-muted-foreground">
              {parkingSpots.length - occupiedSpots} disponibles
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Proyectos Activos</CardTitle>
            <GanttChartSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{activeProjects}</div>
            <p className="text-xs text-muted-foreground">
              en propuesta o votación
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pagos Pendientes</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unpaidAssignments}</div>
            <p className="text-xs text-muted-foreground">
              en asignaciones de parqueo
            </p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Bienvenido, Administrador</CardTitle>
        </CardHeader>
        <CardContent>
            <p>Desde este panel puedes gestionar todos los aspectos de la comunidad. Usa el menú de la izquierda para navegar entre las diferentes secciones. Actualmente, la aplicación funciona con datos de prueba.</p>
        </CardContent>
      </Card>
    </div>
  );
}
