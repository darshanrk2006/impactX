export type UserRole = 
  | 'CITIZEN' 
  | 'STUDENT' 
  | 'UNIVERSITY_COORDINATOR' 
  | 'INDUSTRY_PARTNER' 
  | 'MENTOR' 
  | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  bio: string;
  organization: string;
  department?: string;
  university?: string;
  location: string;
  skills: string[];
  capabilities: Record<string, number>; // e.g. { "AI/ML": 90, "IoT": 80, ... }
  rating?: number;
  activeProjectsCount?: number;
}

export interface UniversityPartner {
  id: string;
  name: string;
  code: string;
  location: string;
  state: string;
  coordinatorName: string;
  coordinatorEmail: string;
  researchCenters: string[];
  focusAreas: string[];
  verifiedProjectsCount: number;
  availableMentorsCount: number;
  studentCount: number;
  badge?: string;
}

export interface IndustryPartner {
  id: string;
  name: string;
  sector: string;
  location: string;
  contactPerson: string;
  contactEmail: string;
  pilotFacilities: string[];
  grantBudgetINR: number;
  techCapabilities: string[];
  activePilots: number;
  openChallengesCount: number;
  aiMatchRationale?: string;
  badge?: string;
}

export interface CapabilityGenome {
  required: Record<string, number>; // e.g. { "AI/ML": 90, "IoT": 80, "Water Engineering": 90, ... }
  current: Record<string, number>;  // e.g. { "AI/ML": 100, "IoT": 70, "Water Engineering": 0, ... }
}

export interface CapabilityGap {
  domain: string;
  requiredLevel: number;
  currentLevel: number;
  gapPercentage: number;
  urgency: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW';
  recommendedProfiles: string[];
  actionRecommendation: string;
}

export interface TeamMemberProfile {
  userId: string;
  name: string;
  roleInTeam: string;
  university: string;
  avatar: string;
  capabilities: Record<string, number>;
  isRecommendedAddition?: boolean;
}

export interface TeamComposition {
  teamId: string;
  teamName: string;
  projectId: string;
  members: TeamMemberProfile[];
  genome: CapabilityGenome;
  gaps: CapabilityGap[];
  matchScore: number; // 0 to 100
}
