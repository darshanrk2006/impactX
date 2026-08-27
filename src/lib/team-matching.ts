import { CapabilityGenome, CapabilityGap, User, TeamComposition, Problem } from '../types';
import { STUDENT_ROSTER, DEMO_USERS } from '../data/users';

export const STANDARD_GENOME_DIMENSIONS = [
  'Technical Skills',
  'Domain Expertise',
  'Field Access',
  'Community Validation',
  'UX Design',
  'Business / Sustainability',
  'Industry Support'
];

export function computeCapabilityGaps(genome: CapabilityGenome): CapabilityGap[] {
  const gaps: CapabilityGap[] = [];

  for (const dimension of STANDARD_GENOME_DIMENSIONS) {
    const required = genome.required[dimension] || 0;
    const current = genome.current[dimension] || 0;
    const gap = Math.max(0, required - current);

    if (gap > 15) {
      let urgency: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW' = 'LOW';
      if (gap >= 50) urgency = 'CRITICAL';
      else if (gap >= 30) urgency = 'HIGH';
      else urgency = 'MODERATE';

      let actionRec = `Add a specialist with strong ${dimension.toLowerCase()} experience.`;
      const recProfiles: string[] = [];

      if (dimension === 'Domain Expertise') {
        actionRec = 'Critical domain gap: Add Dr. Suresh Kumar (Senior Hydrologist) or an Environmental Engineering specialist.';
        recProfiles.push('Dr. Suresh Kumar (IIT Madras - Senior Hydrologist)', 'Kavita Menon (Anna University - Hydrology & Water Resources)');
      } else if (dimension === 'Field Access') {
        actionRec = 'No on-ground testing access: Connect with Priya Raman (Kanchipuram Panchayat) for immediate hamlet testbed access.';
        recProfiles.push('Priya Raman (Panchayat Water Committee Lead)', 'Gram Panchayat Field Liaison');
      } else if (dimension === 'Industry Support') {
        actionRec = 'Missing industrial testing equipment: Formalize pilot partnership with AquaTech Solutions for sensor telemetry grant.';
        recProfiles.push('AquaTech Solutions (Smart Water Division)', 'GreenGrid Systems Sandbox');
      } else if (dimension === 'UX Design') {
        actionRec = 'Improve accessibility: Recruit a UI/UX designer specialized in vernacular / low-literacy interfaces.';
        recProfiles.push('Arjun Kumar (AI/UX Specialist)', 'Vernacular Interaction Designer');
      }

      gaps.push({
        domain: dimension,
        requiredLevel: required,
        currentLevel: current,
        gapPercentage: gap,
        urgency,
        recommendedProfiles: recProfiles,
        actionRecommendation: actionRec
      });
    }
  }

  return gaps.sort((a, b) => b.gapPercentage - a.gapPercentage);
}

export function recommendTeamForProblem(problem: Problem): TeamComposition {
  // Baseline required genome based on problem domain
  const required: Record<string, number> = {
    'Technical Skills': 90,
    'Domain Expertise': 90,
    'Field Access': 85,
    'Community Validation': 80,
    'UX Design': 65,
    'Business / Sustainability': 60,
    'Industry Support': 75
  };

  // Initial student team (e.g. Arjun Kumar + Rahul Sharma)
  const currentMembers = [
    {
      userId: 'user-arjun-kumar',
      name: 'Arjun Kumar',
      roleInTeam: 'AI / Embedded Lead',
      university: 'Rajalakshmi Engineering College',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      capabilities: {
        'Technical Skills': 95,
        'Domain Expertise': 35,
        'Field Access': 40,
        'Community Validation': 30,
        'UX Design': 75,
        'Business / Sustainability': 45,
        'Industry Support': 30
      }
    },
    {
      userId: 'user-rahul-sharma',
      name: 'Rahul Sharma',
      roleInTeam: 'Cloud & Telemetry Systems',
      university: 'Rajalakshmi Engineering College',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      capabilities: {
        'Technical Skills': 90,
        'Domain Expertise': 30,
        'Field Access': 35,
        'Community Validation': 35,
        'UX Design': 85,
        'Business / Sustainability': 55,
        'Industry Support': 35
      }
    }
  ];

  // Aggregated current team capability
  const current: Record<string, number> = {
    'Technical Skills': 95,
    'Domain Expertise': 35,  // GAP!
    'Field Access': 40,       // GAP!
    'Community Validation': 35, // GAP!
    'UX Design': 80,
    'Business / Sustainability': 50,
    'Industry Support': 30   // GAP!
  };

  const genome: CapabilityGenome = { required, current };
  const gaps = computeCapabilityGaps(genome);

  return {
    teamId: 'team-hydro-matched',
    teamName: 'HydroInnovators Cross-University Team',
    projectId: 'proj-smart-water-kanchi',
    members: currentMembers,
    genome,
    gaps,
    matchScore: 68
  };
}

export function recommendAdditionsToFillGaps(gaps: CapabilityGap[]): User[] {
  // Returns matching candidates from student/mentor/partner roster
  const additions: User[] = [];
  const domainGap = gaps.find(g => g.domain === 'Domain Expertise');
  const fieldGap = gaps.find(g => g.domain === 'Field Access');
  const indGap = gaps.find(g => g.domain === 'Industry Support');

  if (domainGap) {
    const kavita = STUDENT_ROSTER.find(u => u.id === 'user-kavita-menon');
    if (kavita) additions.push(kavita);
  }

  if (fieldGap) {
    const priya = DEMO_USERS.find(u => u.id === 'user-priya-raman');
    if (priya) additions.push(priya);
  }

  if (indGap) {
    const aquatech = DEMO_USERS.find(u => u.id === 'user-aquatech');
    if (aquatech) additions.push(aquatech);
  }

  return additions;
}
