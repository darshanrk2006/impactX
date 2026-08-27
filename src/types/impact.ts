export type VerificationStatus = 
  | 'PENDING' 
  | 'SUBMITTED' 
  | 'PARTIAL' 
  | 'VERIFIED' 
  | 'AUDITED';

export type EvidenceType = 
  | 'BASELINE_SURVEY' 
  | 'PILOT_SENSOR_DATA' 
  | 'COMMUNITY_FEEDBACK' 
  | 'GOVERNMENT_AUDIT' 
  | 'THIRD_PARTY_AUDIT';

export interface ImpactEvidence {
  id: string;
  metricId: string;
  evidenceType: EvidenceType;
  title: string;
  description: string;
  documentUrl?: string;
  fileName?: string;
  fileSizeBytes?: number;
  status: VerificationStatus;
  verifiedBy?: string;
  verifiedDate?: string;
  confidenceScoreContribution: number; // e.g. +25%
  auditNotes?: string;
  createdAt: string;
}

export interface ImpactMetric {
  id: string;
  projectId: string;
  metricName: string;
  claimedValue: string;
  verifiedValue: string;
  unit: string;
  confidenceScore: number; // 0 to 100
  status: VerificationStatus;
  evidences: ImpactEvidence[];
}

export interface VerificationTierBreakdown {
  baselineEvidence: 'VERIFIED' | 'PARTIAL' | 'PENDING';
  pilotData: 'VERIFIED' | 'PARTIAL' | 'PENDING';
  communityValidation: 'VERIFIED' | 'PARTIAL' | 'PENDING';
  independentEvidence: 'VERIFIED' | 'PARTIAL' | 'PENDING';
}

export interface ImpactPassport {
  id: string;
  projectId: string;
  projectTitle: string;
  problemTitle: string;
  domain: string;
  location: string;
  passportNumber: string;
  problemVerified: boolean;
  prototypeTested: boolean;
  pilotCompleted: boolean;
  communityValidated: boolean;
  industryPartnered: boolean;
  overallConfidence: number; // 0 to 100 e.g. 89%
  breakdown: VerificationTierBreakdown;
  verifiedOutcomes: {
    primaryMetric: string;
    primaryValue: string;
    beneficiariesCount: number;
    pilotDurationDays: number;
    economicSavingINR?: string;
    carbonOffsetTons?: string;
  };
  cryptographicSeal: string;
  qrPayloadUrl: string;
  issuedDate: string;
  issuerOrg: string;
  authorizedSignatures: {
    role: string;
    name: string;
    organization: string;
  }[];
}
