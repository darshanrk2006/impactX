import { SeverityLevel } from './problem';

export type ProjectStatus = 
  | 'PLANNING' 
  | 'ACTIVE' 
  | 'AT_RISK' 
  | 'PAUSED' 
  | 'ABANDONED' 
  | 'PILOT_COMPLETED' 
  | 'VERIFIED_IMPACT';

export type RiskCategory = 
  | 'TEAM_CAPABILITY' 
  | 'MENTOR_SUPPORT' 
  | 'INDUSTRY_SUPPORT' 
  | 'PILOT_READINESS' 
  | 'TIMELINE' 
  | 'TECHNICAL_RISK' 
  | 'COMMUNITY_VALIDATION' 
  | 'FUNDING_READINESS';

export interface ProjectMilestone {
  id: string;
  projectId: string;
  title: string;
  description: string;
  orderIndex: number;
  isCompleted: boolean;
  dueDate?: string;
  completedAt?: string;
}

export interface ProjectRisk {
  id: string;
  projectId: string;
  riskName: string;
  category: RiskCategory;
  severity: SeverityLevel;
  rootCause: string;
  isMitigated: boolean;
}

export interface Intervention {
  id: string;
  projectId: string;
  riskId?: string;
  title: string;
  description: string;
  riskName: string;
  rootCause: string;
  recommendedAction: string;
  expectedScoreImprovement: number; // e.g. +16
  actionType: 'CONNECT_MENTOR' | 'PARTNER_INDUSTRY' | 'SECURE_PILOT' | 'REASSIGN_OWNERSHIP' | 'REDUCE_SCOPE';
  partnerId?: string;
  partnerName?: string;
  mentorId?: string;
  mentorName?: string;
  isApplied: boolean;
  appliedAt?: string;
}

export interface ProjectAsset {
  id: string;
  projectId: string;
  assetType: 'CAD_DESIGN' | 'SOURCE_CODE' | 'DATASET' | 'MENTOR_FEEDBACK' | 'CIRCUIT_SCHEMATIC' | 'RESEARCH_DOC';
  title: string;
  uri: string;
  description: string;
  fileSizeBytes: number;
  createdAt: string;
}

export interface ProjectLesson {
  id: string;
  projectId: string;
  projectTitle: string;
  whatWorked: string;
  whatFailed: string;
  reasonForAbandonment?: string;
  aiRecommendation: string;
}

export interface ProjectContinuity {
  id: string;
  projectId: string;
  isAvailableForAdoption: boolean;
  completionPercentage: number;
  stoppedReason: string;
  inheritedCompleted: string[];
  inheritedRemaining: string[];
  adoptionCompatibility: number; // e.g. 88%
  previousTeamSummary: string;
  availableAssets: ProjectAsset[];
  adoptedByProjectId?: string;
  adoptedAt?: string;
}

export interface SurvivalScoreBreakdown {
  overallScore: number; // 0 to 100
  status: 'CRITICAL' | 'AT_RISK' | 'STABLE' | 'RESILIENT';
  teamCapability: number; // 0 to 100
  mentorSupport: number;
  industrySupport: number;
  pilotReadiness: number;
  timeline: number;
  technicalFeasibility: number;
  communityValidation: number;
  fundingReadiness: number;
  aiExplanation: string;
  projectedScoreAfterInterventions: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  problemId: string;
  problemTitle: string;
  domain: string;
  location: string;
  status: ProjectStatus;
  survivalScore: SurvivalScoreBreakdown;
  completionPercentage: number;
  teamId: string;
  teamName: string;
  memberCount: number;
  repoUrl?: string;
  demoUrl?: string;
  milestones: ProjectMilestone[];
  risks: ProjectRisk[];
  interventions: Intervention[];
  assets: ProjectAsset[];
  lessons?: ProjectLesson[];
  continuityRecord?: ProjectContinuity;
  createdAt: string;
  updatedAt: string;
}
