import type { Profile, Vehicle, ParkingSpot, ParkingAssignment, CommunityProject, ProjectQuote, AppNotification, ProjectVote } from './types';

const generateId = () => Math.random().toString(36).substring(2, 10);

const names = [
  "Juan", "Carlos", "Andrés", "Santiago", "David", "Alejandro", "Mateo", "Daniel", "Sebastián", "Nicolás",
  "Mariana", "Valentina", "Isabella", "Camila", "Sofía", "Daniela", "Valeria", "Luciana", "Gabriela", "Laura"
];
const lastNames = [
  "Rodríguez", "Gómez", "García", "Pérez", "Martínez", "López", "Hernández", "Díaz", "Sánchez", "Ramírez",
  "González", "Torres", "Rojas", "Jiménez", "Vargas", "Moreno", "Álvarez", "Ruiz", "Romero", "Navarro"
];

const generateColombianPhone = () => `3${Math.floor(10 + Math.random() * 20)}${Math.floor(1000000 + Math.random() * 9000000)}`;

const generateHouseNumber = (interior: number, houseIndex: number) => `Int ${interior} Casa ${String(houseIndex).padStart(2, '0')}`;

const generateLicensePlate = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  let plate = '';
  for (let i = 0; i < 3; i++) plate += letters.charAt(Math.floor(Math.random() * letters.length));
  for (let i = 0; i < 3; i++) plate += numbers.charAt(Math.floor(Math.random() * numbers.length));
  return plate;
};

const carBrands = ["Chevrolet", "Renault", "Nissan", "Toyota", "Mazda", "Kia", "Ford", "Volkswagen"];
const carModels = ["Onix", "Sandero", "Versa", "Corolla", "CX-5", "Picanto", "Explorer", "Jetta"];
const carColors = ["Rojo", "Azul", "Blanco", "Negro", "Gris", "Plata"];

// Generate Profiles
export const profiles: Profile[] = [];
// Admin user is now managed in Firestore. This is here for reference.
profiles.push({
  id: 'admin-user-id', // Use a fixed, known ID for the admin
  email: 'admin@grecoph.com',
  fullName: 'Admin General',
  role: 'admin',
  phone: '3001234567',
  interiorNumber: 1,
  houseNumber: 'Int 1 Casa 01',
  createdAt: new Date(),
});

let houseCounter = 1;
for (let i = 1; i <= 50; i++) {
  const interior = Math.floor((i - 1) / 7) + 1; // Distribute across 8 interiors
  const name = names[Math.floor(Math.random() * names.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const email = i === 1 ? 'residente1@grecoph.com' : `${name.toLowerCase()}${i}@email.com`;
  
  profiles.push({
    id: `resident-user-id-${i}`,
    email,
    fullName: `${name} ${lastName}`,
    role: 'resident',
    phone: generateColombianPhone(),
    interiorNumber: interior,
    houseNumber: generateHouseNumber(interior, houseCounter++),
    createdAt: new Date(new Date().setDate(new Date().getDate() - Math.random() * 365)),
  });
  if (houseCounter > 21) houseCounter = 1;
}

// Generate Vehicles
export const vehicles: Vehicle[] = [];
for (let i = 0; i < 45; i++) {
  const resident = profiles[Math.floor(1 + Math.random() * 50)]; // Assign to residents only
  vehicles.push({
    id: `vehicle-id-${i}`,
    userId: resident.id,
    licensePlate: generateLicensePlate(),
    brand: carBrands[Math.floor(Math.random() * carBrands.length)],
    model: carModels[Math.floor(Math.random() * carModels.length)],
    color: carColors[Math.floor(Math.random() * carColors.length)],
    active: true,
  });
}

// Generate Parking Spots
export const parkingSpots: ParkingSpot[] = [];
for (let i = 1; i <= 32; i++) {
  parkingSpots.push({
    id: `spot-id-${i}`,
    spotNumber: `P${String(i).padStart(2, '0')}`,
    status: 'available',
    location: `Nivel ${Math.ceil(i/16)}`
  });
}

// Generate Parking Assignments
export const parkingAssignments: ParkingAssignment[] = [];
const assignedSpots = new Set<string>();
const assignedUsers = new Set<string>();
const assignedVehicles = new Set<string>();

for (let i = 0; i < 25; i++) { // Assign 25 spots
  let spot = parkingSpots[Math.floor(Math.random() * parkingSpots.length)];
  while(assignedSpots.has(spot.id)) {
    spot = parkingSpots[Math.floor(Math.random() * parkingSpots.length)];
  }
  
  let resident = profiles[Math.floor(1 + Math.random() * 50)];
  let vehicle = vehicles.find(v => v.userId === resident.id);
  while(assignedUsers.has(resident.id) || !vehicle || assignedVehicles.has(vehicle.id)) {
    resident = profiles[Math.floor(1 + Math.random() * 50)];
    vehicle = vehicles.find(v => v.userId === resident.id);
  }

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - Math.floor(Math.random() * 30));
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + 3);

  parkingAssignments.push({
    id: `assignment-id-${i}`,
    parkingSpotId: spot.id,
    userId: resident.id,
    vehicleId: vehicle.id,
    startDate,
    endDate,
    paymentStatus: Math.random() > 0.3 ? 'paid' : 'unpaid',
    status: 'active',
    createdAt: new Date(startDate.getTime() - 86400000),
  });
  
  spot.status = 'occupied';
  assignedSpots.add(spot.id);
  assignedUsers.add(resident.id);
  assignedVehicles.add(vehicle.id);
}


// Generate Community Projects
export const communityProjects: CommunityProject[] = [
  {
    id: 'project-1',
    title: 'Remodelación Salón Comunal',
    description: 'Actualización y modernización del salón comunal para mejorar su funcionalidad y estética.',
    justification: 'El salón actual se encuentra deteriorado y no cumple con las necesidades de la comunidad para eventos.',
    priority: 'high',
    viability: 'Alta, con cotizaciones ya recibidas.',
    budget: 35000000,
    status: 'voting',
    votingDeadline: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    createdBy: 'admin-user-id',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 10)),
  },
  {
    id: 'project-2',
    title: 'Instalación de Cámaras de Seguridad Adicionales',
    description: 'Expandir el sistema de CCTV en puntos ciegos identificados para aumentar la seguridad.',
    justification: 'Se han reportado incidentes menores en áreas sin cobertura de vigilancia.',
    priority: 'high',
    viability: 'Técnicamente viable, pendiente de presupuesto.',
    budget: 18000000,
    status: 'approved',
    votingDeadline: new Date(new Date().setDate(new Date().getDate() - 20)),
    createdBy: 'admin-user-id',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 40)),
  },
  {
    id: 'project-3',
    title: 'Mejoramiento de Jardines y Zonas Verdes',
    description: 'Contratación de un paisajista para renovar las áreas verdes del conjunto.',
    justification: 'Mejorar la estética del conjunto y crear espacios más agradables para los residentes.',
    priority: 'medium',
    viability: 'Depende de la aprobación del presupuesto por parte de la comunidad.',
    budget: 12000000,
    status: 'proposal',
    votingDeadline: new Date(new Date().getTime() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    createdBy: 'admin-user-id',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 2)),
  },
   {
    id: 'project-4',
    title: 'Impermeabilización de Terrazas',
    description: 'Aplicar un nuevo sistema de impermeabilización en las terrazas de los bloques 5 y 6.',
    justification: 'Se han presentado filtraciones y humedades en los apartamentos del último piso.',
    priority: 'high',
    viability: 'Es una reparación necesaria y urgente.',
    budget: 45000000,
    status: 'rejected',
    votingDeadline: new Date(new Date().setDate(new Date().getDate() - 90)),
    createdBy: 'admin-user-id',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 120)),
  },
];

// Generate Project Quotes
export const projectQuotes: ProjectQuote[] = [
  { id: 'quote-1-1', projectId: 'project-1', providerName: 'Construcciones ABC', amount: 34500000, description: 'Propuesta integral con acabados premium.', fileUrl: '#', fileName: 'cotizacion_abc.pdf', createdAt: new Date() },
  { id: 'quote-1-2', projectId: 'project-1', providerName: 'Remodelaciones El Progreso', amount: 32000000, description: 'Opción con excelente relación calidad-precio.', fileUrl: '#', fileName: 'cotizacion_progreso.pdf', createdAt: new Date() },
  { id: 'quote-2-1', projectId: 'project-2', providerName: 'Seguridad 24/7', amount: 17800000, description: 'Incluye 10 cámaras HD y DVR de última generación.', fileUrl: '#', fileName: 'cotizacion_seg247.pdf', createdAt: new Date() },
  { id: 'quote-2-2', projectId: 'project-2', providerName: 'Vigilancia Electrónica SAS', amount: 18200000, description: 'Cámaras 4K y monitoreo en la nube por 1 año.', fileUrl: '#', fileName: 'cotizacion_vigilancia.pdf', createdAt: new Date() },
  { id: 'quote-3-1', projectId: 'project-3', providerName: 'Jardines El Edén', amount: 11500000, description: 'Diseño paisajístico completo y siembra.', fileUrl: '#', fileName: 'cotizacion_eden.pdf', createdAt: new Date() },
];

export const projectVotes: ProjectVote[] = [];
// Simulate some votes for the 'voting' project
for (let i = 1; i <= 25; i++) {
  projectVotes.push({
    id: `vote-${i}`,
    projectId: 'project-1',
    userId: `resident-user-id-${i}`,
    voteChoice: Math.random() > 0.5 ? 'quote-1-1' : 'quote-1-2',
    createdAt: new Date(),
  });
}

// Generate Notifications
export const notifications: AppNotification[] = [];
profiles.filter(p => p.role === 'resident').forEach((resident, index) => {
  if (index < 5) { // Send notifications to first 5 residents
    notifications.push({
      id: `notif-${resident.id}-1`,
      userId: resident.id,
      title: 'Nuevo proyecto en votación',
      message: `El proyecto "${communityProjects[0].title}" está listo para tu votación. Tienes hasta el ${communityProjects[0].votingDeadline.toLocaleDateString()}.`,
      type: 'project',
      read: Math.random() > 0.5,
      createdAt: new Date(),
    });
  }
  const assignment = parkingAssignments.find(pa => pa.userId === resident.id);
  if (assignment) {
    notifications.push({
      id: `notif-${resident.id}-2`,
      userId: resident.id,
      title: 'Recordatorio de Parqueadero',
      message: `Tu asignación del parqueadero ${parkingSpots.find(ps => ps.id === assignment.parkingSpotId)?.spotNumber} vence el ${assignment.endDate.toLocaleDateString()}.`,
      type: 'parking',
      read: true,
      createdAt: new Date(new Date().setDate(new Date().getDate() - 30)),
    });
  }
});
