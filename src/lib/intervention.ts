import { Intervention, ProjectRisk, Project } from '../types';

export interface RecoveryPlan {
  projectId: string;
  projectTitle: string;
  currentScore: number;
  projectedScore: number;
  criticalRisksCount: number;
  recommendedInterventions: Intervention[];
  executionRoadmap: {
    phase: string;
    action: string;
    expectedImpact: string;
    owner: string;
  }[];
}

export function generateRecoveryPlan(project: Project): RecoveryPlan {
  const currentScore = project.survivalScore.overallScore;
  const projectedScore = project.survivalScore.projectedScoreAfterInterventions || 84;

  const defaultInterventions: Intervention[] = [
    {
      id: `int-mentor-${project.id}`,
      projectId: project.id,
      title: 'Assign Hydrology & Water Domain Advisor',
      description: 'Onboard Dr. Suresh Kumar (IIT Madras) to conduct monthly design reviews on groundwater drawdown curves and transducer calibration.',
      riskName: 'Missing Domain & Hydrology Mentorship',
      rootCause: 'Team lacks civil/groundwater engineering insight on seasonal aquifer recharge behavior.',
      recommendedAction: 'Connect with Dr. Suresh Kumar (IIT Madras)',
      expectedScoreImprovement: 7,
      actionType: 'CONNECT_MENTOR',
      mentorId: 'user-dr-suresh',
      mentorName: 'Dr. Suresh Kumar',
      isApplied: false
    },
    {
      id: `int-ind-${project.id}`,
      projectId: project.id,
      title: 'Secure Industrial IoT Hardware Grant from AquaTech Solutions',
      description: 'Formalize sandbox MOU with AquaTech Solutions for 4 IP68 submersible pressure sensors, LoRa gateway, and ₹2,50,000 pilot testing grant.',
      riskName: 'No Formal Pilot Hardware Sponsor',
      rootCause: 'Lab prototype uses fragile hobbyist sensors; industrial weatherproofing needed.',
      recommendedAction: 'Apply for AquaTech Solutions Smart Water Sandbox Grant',
      expectedScoreImprovement: 9,
      actionType: 'PARTNER_INDUSTRY',
      partnerId: 'ind-aquatech',
      partnerName: 'AquaTech Solutions',
      isApplied: false
    },
    {
      id: `int-pilot-${project.id}`,
      projectId: project.id,
      title: 'Sign Ground Testbed MOU with Kanchipuram Panchayat',
      description: 'Engage Priya Raman and local valve operator Sri Murugan to assign 2 overhead water tanks in Kanchipuram for 60-day telemetry deployment.',
      riskName: 'Lack of Panchayat Valve Operator Protocol',
      rootCause: 'Need field access and local operator involvement for sustained adoption.',
      recommendedAction: 'Request pilot partnership with Kanchipuram Panchayat Council',
      expectedScoreImprovement: 6,
      actionType: 'SECURE_PILOT',
      partnerName: 'Kanchipuram Panchayat Council',
      isApplied: false
    }
  ];

  const interventions = project.interventions.length > 0 ? project.interventions : defaultInterventions;

  const executionRoadmap = [
    {
      phase: 'Week 1-2 (Immediate)',
      action: 'Conduct technical alignment session with Dr. Suresh Kumar & finalize LoRa packet schema.',
      expectedImpact: '+7 Score Delta (Domain Expertise Secured)',
      owner: 'Arjun Kumar (Team Lead)'
    },
    {
      phase: 'Week 3-4',
      action: 'Receive AquaTech IP68 test probes and configure gateway at REC IoT Lab.',
      expectedImpact: '+9 Score Delta (Hardware Readiness)',
      owner: 'Meera Iyer (Hardware Lead)'
    },
    {
      phase: 'Week 5-6',
      action: 'Mount solar nodes on Kanchipuram overhead tanks and train operator Sri Murugan on LED alert box.',
      expectedImpact: '+6 Score Delta (Community Pilot Live)',
      owner: 'Priya Raman (Panchayat Coordinator)'
    }
  ];

  return {
    projectId: project.id,
    projectTitle: project.title,
    currentScore,
    projectedScore,
    criticalRisksCount: project.risks.filter(r => !r.isMitigated).length || 3,
    recommendedInterventions: interventions,
    executionRoadmap
  };
}
