import { create } from 'zustand';
import { Project, Intervention, ProjectContinuity, ImpactPassport, ImpactEvidence, ProjectStatus } from '../types';
import { PROJECTS_DATA, DEMO_IMPACT_PASSPORTS } from '../data/projects';
import { simulateInterventionScore } from '../lib/survival-score';
import { calculateImpactConfidence, generateDigitalImpactPassport } from '../lib/impact-proof';

interface ProjectState {
  projects: Project[];
  activeProject: Project | null;
  impactPassports: ImpactPassport[];
  
  // Actions
  setActiveProject: (project: Project | null) => void;
  setActiveProjectById: (id: string) => void;
  applyIntervention: (projectId: string, interventionId: string) => { oldScore: number; newScore: number };
  adoptVaultProject: (vaultProjectId: string, adoptingTeamName: string) => Project;
  submitEvidence: (projectId: string, evidence: Omit<ImpactEvidence, 'id' | 'createdAt'>) => void;
  issueNewPassport: (projectId: string) => ImpactPassport;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: PROJECTS_DATA,
  activeProject: PROJECTS_DATA[0],
  impactPassports: DEMO_IMPACT_PASSPORTS,

  setActiveProject: (project) => set({ activeProject: project }),

  setActiveProjectById: (id) => {
    const found = get().projects.find(p => p.id === id) || null;
    set({ activeProject: found });
  },

  applyIntervention: (projectId: string, interventionId: string) => {
    const { projects, activeProject } = get();
    const proj = projects.find(p => p.id === projectId) || activeProject;
    if (!proj) return { oldScore: 68, newScore: 84 };

    const oldScore = proj.survivalScore.overallScore;
    
    // Update interventions
    const updatedInterventions = proj.interventions.map(int => {
      if (int.id === interventionId || interventionId === 'all') {
        return { ...int, isApplied: true, appliedAt: new Date().toISOString() };
      }
      return int;
    });

    const appliedCount = updatedInterventions.filter(i => i.isApplied).length;
    const newSurvivalBreakdown = simulateInterventionScore(proj.survivalScore, appliedCount);
    newSurvivalBreakdown.aiExplanation = 'Project resilience upgraded! Pilot hardware grant secured with AquaTech Solutions and domain mentorship active with Dr. Suresh Kumar.';
    
    const updatedProject: Project = {
      ...proj,
      status: 'ACTIVE' as ProjectStatus,
      survivalScore: newSurvivalBreakdown,
      interventions: updatedInterventions,
      risks: proj.risks.map(r => ({ ...r, isMitigated: true })),
      completionPercentage: Math.min(100, proj.completionPercentage + 15)
    };

    set({
      projects: projects.map(p => p.id === projectId ? updatedProject : p),
      activeProject: activeProject?.id === projectId ? updatedProject : activeProject
    });

    return { oldScore, newScore: newSurvivalBreakdown.overallScore };
  },

  adoptVaultProject: (vaultProjectId: string, adoptingTeamName: string) => {
    const { projects } = get();
    const vaultProj = projects.find(p => p.id === vaultProjectId);
    if (!vaultProj) throw new Error('Vault project not found');

    const newProjectId = `proj-adopted-${Date.now()}`;
    const adoptedProject: Project = {
      id: newProjectId,
      title: `${vaultProj.title} (Active Phase 2)`,
      slug: `${vaultProj.slug}-adopted`,
      description: `Successor deployment of ${vaultProj.title}. Inherited complete CAD designs, PCB firmware, and 180-day telemetry dataset.`,
      problemId: vaultProj.problemId,
      problemTitle: vaultProj.problemTitle,
      domain: vaultProj.domain,
      location: vaultProj.location,
      status: 'ACTIVE',
      survivalScore: {
        overallScore: 82,
        status: 'STABLE',
        teamCapability: 85,
        mentorSupport: 88,
        industrySupport: 75,
        pilotReadiness: 80,
        timeline: 85,
        technicalFeasibility: 90,
        communityValidation: 80,
        fundingReadiness: 70,
        aiExplanation: 'Project revitalized! Previous hardware assets and training datasets inherited with high 88% team compatibility.',
        projectedScoreAfterInterventions: 92
      },
      completionPercentage: vaultProj.completionPercentage,
      teamId: `team-${Date.now()}`,
      teamName: adoptingTeamName || 'REC Vanguard Hydro Innovators',
      memberCount: 4,
      repoUrl: vaultProj.repoUrl,
      milestones: [
        {
          id: `m-inherit-1`,
          projectId: newProjectId,
          title: 'Inherit & Validate 2024 Schematics and Telemetry Datasets',
          description: 'Verified IP66 CAD enclosure and ESP32 code base from Continuity Vault.',
          orderIndex: 1,
          isCompleted: true,
          completedAt: new Date().toISOString()
        },
        {
          id: `m-inherit-2`,
          projectId: newProjectId,
          title: 'LoRaWAN Transceiver Migration & Submersible Probes',
          description: 'Migrating legacy GSM module to ultra-low-power LoRa gateway.',
          orderIndex: 2,
          isCompleted: false,
          dueDate: '2026-09-20T00:00:00Z'
        },
        {
          id: `m-inherit-3`,
          projectId: newProjectId,
          title: 'Panchayat Overhead Tank Pilot Commissioning',
          description: 'Deploy 2 live sensor nodes with local valve operator Tamil audio box.',
          orderIndex: 3,
          isCompleted: false,
          dueDate: '2026-10-15T00:00:00Z'
        }
      ],
      risks: [],
      interventions: [],
      assets: vaultProj.assets,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Mark vault project as adopted
    const updatedProjects = projects.map(p => {
      if (p.id === vaultProjectId && p.continuityRecord) {
        return {
          ...p,
          continuityRecord: {
            ...p.continuityRecord,
            isAvailableForAdoption: false,
            adoptedByProjectId: newProjectId,
            adoptedAt: new Date().toISOString()
          }
        };
      }
      return p;
    });

    set({
      projects: [adoptedProject, ...updatedProjects],
      activeProject: adoptedProject
    });

    return adoptedProject;
  },

  submitEvidence: (projectId: string, evidenceData) => {
    const { projects, activeProject } = get();
    const proj = projects.find(p => p.id === projectId) || activeProject;
    if (!proj) return;

    // Simulate verified evidence update
    const newEvidence: ImpactEvidence = {
      id: `ev-${Date.now()}`,
      verifiedBy: 'Dr. Suresh Kumar (IIT Madras Auditor)',
      verifiedDate: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      ...evidenceData,
      status: 'VERIFIED'
    };

    // Update project
    const updatedProjects = projects.map(p => {
      if (p.id === projectId) {
        return {
          ...p,
          completionPercentage: Math.min(100, p.completionPercentage + 10)
        };
      }
      return p;
    });

    set({ projects: updatedProjects });
  },

  issueNewPassport: (projectId: string) => {
    const { projects, impactPassports } = get();
    const proj = projects.find(p => p.id === projectId);
    
    const newPassport = generateDigitalImpactPassport(
      projectId,
      proj?.title || 'Smart Village Water Monitor',
      proj?.problemTitle || 'Seasonal Drinking Water Scarcity',
      proj?.domain || 'Water Management',
      proj?.location || 'Kanchipuram District, Tamil Nadu',
      {
        primaryMetric: 'Water Wastage Reduction',
        primaryValue: '18.4%',
        beneficiariesCount: 1240,
        pilotDurationDays: 90,
        economicSavingINR: '₹4,80,000 / year saved in emergency tanker logistics'
      }
    );

    set({
      impactPassports: [newPassport, ...impactPassports]
    });

    return newPassport;
  }
}));
