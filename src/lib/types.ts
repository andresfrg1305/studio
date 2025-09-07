export interface Profile {
  id: string; // This will be the Firebase Auth UID
  email: string;
  fullName: string;
  role: 'admin' | 'resident';
  phone: string;
  interiorNumber: number;
  houseNumber: string;
  createdAt: Date;
}

export interface Vehicle {
  id: string;
  userId: string;
  licensePlate: string;
  brand: string;
  model: string;
  color: string;
  active: boolean;
}

export interface ParkingSpot {
  id: string;
  spotNumber: string; // P01 to P32
  status: 'available' | 'occupied' | 'assigned';
  location: string;
}

export interface ParkingAssignment {
  id: string;
  parkingSpotId: string;
  userId: string;
  vehicleId: string;
  startDate: Date;
  endDate: Date;
  paymentStatus: 'paid' | 'unpaid';
  status: 'active' | 'expired' | 'cancelled';
  createdAt: Date;
}

export interface CommunityProject {
  id: string;
  title: string;
  description: string;
  justification: string;
  priority: 'high' | 'medium' | 'low';
  viability: string;
  budget: number;
  status: 'proposal' | 'voting' | 'approved' | 'rejected';
  votingDeadline: Date;
  createdBy: string; // user id
  createdAt: Date;
}

export interface ProjectQuote {
  id: string;
  projectId: string;
  providerName: string;
  amount: number;
  description: string;
  fileUrl: string;
  fileName: string;
  createdAt: Date;
}

export interface ProjectVote {
  id: string;
  projectId: string;
  userId: string;
  voteChoice: string; // quote id
  createdAt: Date;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'parking' | 'project' | 'general' | 'payment';
  read: boolean;
  createdAt: Date;
}
