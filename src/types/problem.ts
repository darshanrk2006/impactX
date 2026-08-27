export type SeverityLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type UrgencyLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'IMMEDIATE';
export type ProblemStatus = 
  | 'DRAFT' 
  | 'UNDER_REVIEW' 
  | 'DNA_GENERATED' 
  | 'MATCHED' 
  | 'IN_PROGRESS' 
  | 'RESOLVED';

export interface CapabilityRequirement {
  name: string;
  weight: number; // 0 to 100
  description?: string;
  category: 'Technical' | 'Domain' | 'Field' | 'Design' | 'Business' | 'Industry';
}

export interface QueryResponse {
  id: string;
  responderName: string;
  responderRole: string;
  message: string;
  createdAt: string;
}

export interface CitizenQuery {
  id: string;
  problemId?: string;
  problemTitle?: string;
  citizenName: string;
  citizenPhone: string;
  village: string;
  category: 'WATER_PRESSURE' | 'SENSOR_MAINTENANCE' | 'SCHEDULE_DELAY' | 'AGRICULTURE_PEST' | 'HEALTH_URGENT' | 'GENERAL';
  queryText: string;
  audioDuration?: string;
  status: 'OPEN' | 'RESOLVED' | 'UNDER_REVIEW';
  assignedTo?: string;
  createdAt: string;
  responses: QueryResponse[];
}

export interface ProblemDNA {
  id: string;
  problemId: string;
  issueSummary: string;
  coreDomain: string;
  location: string;
  district?: string;
  state?: string;
  affectedPopulation: number;
  severity: SeverityLevel;
  urgency: UrgencyLevel;
  stakeholders: string[];
  rootCauseHypotheses: string[];
  existingAttempts: string[];
  constraints: string[];
  requiredCapabilities: Record<string, number>; // e.g. { "IoT": 80, "Water Engineering": 90, ... }
  potentialImpact: string;
  rootCauseConfidence: number; // 0 to 100
  completenessScore: number; // 0 to 100
  missingFields: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AdaptiveQuestion {
  id: string;
  problemId: string;
  questionText: string;
  fieldTarget: string;
  category: 'Population' | 'Seasonality' | 'Infrastructure' | 'Attempts' | 'Connectivity' | 'Maintenance' | 'Stakeholder';
  suggestedAnswers?: string[];
  answerText?: string;
  confidenceGain: number;
  orderIndex: number;
}

export interface SimilarProblemReference {
  id: string;
  sourceProblemId: string;
  targetProblemId: string;
  targetProblemTitle: string;
  targetDomain: string;
  targetLocation: string;
  similarityScore: number; // 0 to 100
  matchReason: string;
  status: 'FAILED' | 'PILOT_COMPLETED' | 'ABANDONED' | 'ACTIVE' | 'SCALED';
  failureReason?: string;
  reusableAssets?: string[];
  lessonsLearned?: string[];
}

export interface Problem {
  id: string;
  title: string;
  rawDescription: string;
  domain: string;
  subDomain?: string;
  location: string;
  district: string;
  state: string;
  affectedCount: number;
  severity: SeverityLevel;
  urgency: UrgencyLevel;
  status: ProblemStatus;
  completenessScore: number;
  authorId: string;
  authorName: string;
  authorRole: string;
  communityOrgName?: string;
  createdAt: string;
  problemDNA?: ProblemDNA;
  adaptiveQuestions?: AdaptiveQuestion[];
  similarProblems?: SimilarProblemReference[];
}

export interface InterviewMessage {
  id: string;
  sender: 'ai' | 'user' | 'system';
  content: string;
  timestamp: string;
  fieldTarget?: string;
  suggestedChips?: string[];
  isThinking?: boolean;
}
