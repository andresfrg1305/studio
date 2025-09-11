
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, GanttChartSquare, Users, Wallet } from "lucide-react";
import { collection, query, where, getDocs, getCountFromServer } from 'firebase/firestore';
import { db } from '@/lib/firebase/server';

async function getDashboardStats() {
  try {
    const profilesCol = collection(db, 'profiles');
    const projectsCol = collection(db, 'communityProjects');
    const parkingSpotsCol = collection(db, 'parkingSpots');
    const assignmentsCol = collection(db, 'parkingAssignments');

    // Total Residentes
    const residentsQuery = query(profilesCol, where('role', '==', 'resident'));
    const totalResidentsSnapshot = await getCountFromServer(residentsQuery);
    const totalResidents = totalResidentsSnapshot.data().count;

    // Proyectos Activos
    const activeProjectsQuery = query(projectsCol, where('status', 'in', ['proposal', 'voting']));
    const activeProjectsSnapshot = await getCountFromServer(activeProjectsQuery);
    const activeProjects = activeProjectsSnapshot.data().count;
    
    // Parqueaderos Ocupados
    const occupiedSpotsQuery = query(parkingSpotsCol, where('status', '==', 'occupied'));
    const occupiedSpotsSnapshot = await getCountFromServer(occupiedSpotsQuery);
    const occupiedSpots = occupiedSpotsSnapshot.data().count;

    // Pagos Pendientes
    const unpaidAssignmentsQuery = query(assignmentsCol, where('paymentStatus', '==', 'unpaid'), where('status', '==', 'active'));
    const unpaidAssignmentsSnapshot = await getCountFromServer(unpaidAssignmentsQuery);
    const unpaidAssignments = unpaidAssignmentsSnapshot.data().count;

    return { totalResidents, activeProjects, occupiedSpots, unpaidAssignments };

  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return { totalResidents: 0, activeProjects: 0, occupiedSpots: 0, unpaidAssignments: 0 };
  }
}


export default async function AdminDashboardPage() {
  const { totalResidents, activeProjects, occupiedSpots, unpaidAssignments } = await getDashboardStats();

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
              Datos desde Firestore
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
            <div className="text-2xl font-bold">{occupiedSpots} / 164</div>
            <p className="text-xs text-muted-foreground">
              {164 - occupiedSpots} disponibles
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
            <p>Desde este panel puedes gestionar todos los aspectos de la comunidad. Usa el menú de la izquierda para navegar. Los datos ahora se leen desde la base de datos de Firebase.</p>
        </CardContent>
      </Card>
    </div>
  );
}
