import { SurvivalScoreBreakdown, Project } from '../types';

export interface SurvivalWeights {
  teamCapability: number;      // 0.15
  mentorSupport: number;       // 0.15
  industrySupport: number;     // 0.15
  pilotReadiness: number;      // 0.15
  timeline: number;            // 0.10
  technicalFeasibility: number;// 0.10
  communityValidation: number; // 0.10
  fundingReadiness: number;    // 0.10
}

export const DEFAULT_SURVIVAL_WEIGHTS: SurvivalWeights = {
  teamCapability: 0.15,
  mentorSupport: 0.15,
  industrySupport: 0.15,
  pilotReadiness: 0.15,
  timeline: 0.10,
  technicalFeasibility: 0.10,
  communityValidation: 0.10,
  fundingReadiness: 0.10
};

export function calculateProjectSurvivalScore(breakdown: Partial<SurvivalScoreBreakdown>): SurvivalScoreBreakdown {
  const teamCapability = breakdown.teamCapability ?? 80;
  const mentorSupport = breakdown.mentorSupport ?? 90;
  const industrySupport = breakdown.industrySupport ?? 30;
  const pilotReadiness = breakdown.pilotReadiness ?? 40;
  const timeline = breakdown.timeline ?? 75;
  const technicalFeasibility = breakdown.technicalFeasibility ?? 85;
  const communityValidation = breakdown.communityValidation ?? 50;
  const fundingReadiness = breakdown.fundingReadiness ?? 45;

  const w = DEFAULT_SURVIVAL_WEIGHTS;
  const weightedSum = 
    teamCapability * w.teamCapability +
    mentorSupport * w.mentorSupport +
    industrySupport * w.industrySupport +
    pilotReadiness * w.pilotReadiness +
    timeline * w.timeline +
    technicalFeasibility * w.technicalFeasibility +
    communityValidation * w.communityValidation +
    fundingReadiness * w.fundingReadiness;

  const overallScore = Math.round(weightedSum);

  let status: 'CRITICAL' | 'AT_RISK' | 'STABLE' | 'RESILIENT' = 'AT_RISK';
  if (overallScore < 50) status = 'CRITICAL';
  else if (overallScore < 75) status = 'AT_RISK';
  else if (overallScore < 88) status = 'STABLE';
  else status = 'RESILIENT';

  let aiExplanation = 'This project has strong technical capability but is at risk because no pilot location or industry partner has been secured.';
  if (overallScore >= 80) {
    aiExplanation = 'Project exhibits high resilience with solid multi-stakeholder backing, verified pilot access, and active mentorship.';
  } else if (overallScore < 50) {
    aiExplanation = 'Project is in critical danger of abandonment due to severe gaps in team continuity, pilot testing access, and hardware funding.';
  }

  // Projected score after applying recommended interventions
  const projectedScoreAfterInterventions = Math.min(94, overallScore + 16);

  return {
    overallScore,
    status,
    teamCapability,
    mentorSupport,
    industrySupport,
    pilotReadiness,
    timeline,
    technicalFeasibility,
    communityValidation,
    fundingReadiness,
    aiExplanation,
    projectedScoreAfterInterventions
  };
}

export function simulateInterventionScore(current: SurvivalScoreBreakdown, appliedCount: number): SurvivalScoreBreakdown {
  if (appliedCount <= 0) return current;
  
  // Progressively boost industry, pilot, and community validation as interventions are applied
  const newIndustry = Math.min(95, current.industrySupport + appliedCount * 25);
  const newPilot = Math.min(95, current.pilotReadiness + appliedCount * 22);
  const newCommunity = Math.min(95, current.communityValidation + appliedCount * 18);
  const newMentor = Math.min(100, current.mentorSupport + appliedCount * 5);

  return calculateProjectSurvivalScore({
    ...current,
    industrySupport: newIndustry,
    pilotReadiness: newPilot,
    communityValidation: newCommunity,
    mentorSupport: newMentor
  });
}
