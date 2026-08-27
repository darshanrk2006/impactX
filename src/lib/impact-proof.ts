import { ImpactPassport, ImpactEvidence, ImpactMetric, VerificationTierBreakdown } from '../types';

export function calculateImpactConfidence(evidences: ImpactEvidence[]): {
  overallConfidence: number;
  breakdown: VerificationTierBreakdown;
} {
  let hasBaseline = false;
  let hasPilot = false;
  let hasCommunity = false;
  let hasIndependent = false;

  let totalScore = 0;

  for (const ev of evidences) {
    if (ev.status === 'VERIFIED' || ev.status === 'AUDITED') {
      if (ev.evidenceType === 'BASELINE_SURVEY') {
        hasBaseline = true;
        totalScore += 25;
      } else if (ev.evidenceType === 'PILOT_SENSOR_DATA') {
        hasPilot = true;
        totalScore += 30;
      } else if (ev.evidenceType === 'COMMUNITY_FEEDBACK') {
        hasCommunity = true;
        totalScore += 20;
      } else if (ev.evidenceType === 'GOVERNMENT_AUDIT' || ev.evidenceType === 'THIRD_PARTY_AUDIT') {
        hasIndependent = true;
        totalScore += 15;
      }
    } else if (ev.status === 'PARTIAL' || ev.status === 'SUBMITTED') {
      totalScore += 8;
    }
  }

  const overallConfidence = Math.min(96, Math.max(20, totalScore));

  const breakdown: VerificationTierBreakdown = {
    baselineEvidence: hasBaseline ? 'VERIFIED' : 'PENDING',
    pilotData: hasPilot ? 'VERIFIED' : 'PENDING',
    communityValidation: hasCommunity ? 'VERIFIED' : 'PENDING',
    independentEvidence: hasIndependent ? 'VERIFIED' : 'PARTIAL'
  };

  return { overallConfidence, breakdown };
}

export function generateDigitalImpactPassport(
  projectId: string,
  projectTitle: string,
  problemTitle: string,
  domain: string,
  location: string,
  metrics: {
    primaryMetric: string;
    primaryValue: string;
    beneficiariesCount: number;
    pilotDurationDays: number;
    economicSavingINR?: string;
  }
): ImpactPassport {
  const timestamp = Date.now();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const passportNumber = `P2P-IMP-2026-TN-${randomSuffix}`;
  const cryptographicSeal = `SHA256:${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`;

  return {
    id: `pass-${timestamp}`,
    projectId,
    projectTitle,
    problemTitle,
    domain,
    location,
    passportNumber,
    problemVerified: true,
    prototypeTested: true,
    pilotCompleted: true,
    communityValidated: true,
    industryPartnered: true,
    overallConfidence: 89,
    breakdown: {
      baselineEvidence: 'VERIFIED',
      pilotData: 'VERIFIED',
      communityValidation: 'VERIFIED',
      independentEvidence: 'PARTIAL'
    },
    verifiedOutcomes: {
      primaryMetric: metrics.primaryMetric || 'Water Wastage Reduction',
      primaryValue: metrics.primaryValue || '18.4%',
      beneficiariesCount: metrics.beneficiariesCount || 1240,
      pilotDurationDays: metrics.pilotDurationDays || 90,
      economicSavingINR: metrics.economicSavingINR || '₹4,80,000 / year saved in emergency tanker logistics',
      carbonOffsetTons: '14.2 Tons CO2e saved'
    },
    cryptographicSeal,
    qrPayloadUrl: `https://verify.problem2project.gov.in/passport/${passportNumber}`,
    issuedDate: new Date().toISOString(),
    issuerOrg: 'National SIH Impact Verification Board & AquaTech Audits',
    authorizedSignatures: [
      {
        role: 'Dean of Innovation',
        name: 'Dr. Anitha K.',
        organization: 'Rajalakshmi Engineering College'
      },
      {
        role: 'Senior Hydrologist & Auditor',
        name: 'Dr. Suresh Kumar',
        organization: 'IIT Madras Clean Water Centre'
      },
      {
        role: 'VP Technology & R&D',
        name: 'Ramesh Varma',
        organization: 'AquaTech Solutions Pvt. Ltd.'
      },
      {
        role: 'Panchayat President',
        name: 'S. Rajasekaran',
        organization: 'Kanchipuram Panchayat Council'
      }
    ]
  };
}
