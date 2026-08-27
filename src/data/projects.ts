import { Project, ImpactPassport } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-smart-water-kanchi',
    title: 'Smart Village Water Monitor & Schedule Telemetry',
    slug: 'smart-village-water-monitor-kanchi',
    description: 'An IoT-enabled hydrostatic pressure and LoRa telemetry system to eliminate seasonal water scarcity and pipe leakage in Kanchipuram rural hamlets.',
    problemId: 'prob-water-kanchipuram',
    problemTitle: 'Seasonal Drinking Water Scarcity in Rural Hamlet Clusters',
    domain: 'Water Management',
    location: 'Kanchipuram District, Tamil Nadu',
    status: 'AT_RISK',
    survivalScore: {
      overallScore: 68,
      status: 'AT_RISK',
      teamCapability: 80,
      mentorSupport: 90,
      industrySupport: 30,
      pilotReadiness: 40,
      timeline: 75,
      technicalFeasibility: 85,
      communityValidation: 50,
      fundingReadiness: 45,
      aiExplanation: 'This project has strong technical and software capability but is currently at risk because no official pilot Panchayat agreement or industrial sensor sponsor has been formalized.',
      projectedScoreAfterInterventions: 84
    },
    completionPercentage: 55,
    teamId: 'team-rec-water-warriors',
    teamName: 'REC HydroInnovators',
    memberCount: 3,
    repoUrl: 'https://github.com/rec-hydro/smart-village-water-monitor',
    demoUrl: 'https://water-telemetry-demo.rec.edu.in',
    milestones: [
      {
        id: 'm1',
        projectId: 'proj-smart-water-kanchi',
        title: 'Problem DNA & Hydrology Field Survey',
        description: 'Completed baseline water consumption study across 4 Kanchipuram hamlets.',
        orderIndex: 1,
        isCompleted: true,
        completedAt: '2026-08-16T12:00:00Z'
      },
      {
        id: 'm2',
        projectId: 'proj-smart-water-kanchi',
        title: 'LoRa Tank Sensor & Gateway Breadboard Prototype',
        description: 'Assembled ESP32 + hydrostatic pressure level sensor on lab testbench.',
        orderIndex: 2,
        isCompleted: true,
        completedAt: '2026-08-22T15:00:00Z'
      },
      {
        id: 'm3',
        projectId: 'proj-smart-water-kanchi',
        title: 'Panchayat Pilot Site Securing & Field Deployment',
        description: 'Install 2 overhead tank nodes and 1 Panchayat valve operator box.',
        orderIndex: 3,
        isCompleted: false,
        dueDate: '2026-09-15T00:00:00Z'
      },
      {
        id: 'm4',
        projectId: 'proj-smart-water-kanchi',
        title: '30-Day Pilot Validation & Impact Passport Audit',
        description: 'Verify flow constancy, leak detection, and villager water access savings.',
        orderIndex: 4,
        isCompleted: false,
        dueDate: '2026-10-20T00:00:00Z'
      }
    ],
    risks: [
      {
        id: 'risk-1',
        projectId: 'proj-smart-water-kanchi',
        riskName: 'Missing Domain & Hydrology Mentorship',
        category: 'MENTOR_SUPPORT',
        severity: 'HIGH',
        rootCause: 'Team lacks civil/groundwater engineering insight on seasonal aquifer recharge behavior.',
        isMitigated: false
      },
      {
        id: 'risk-2',
        projectId: 'proj-smart-water-kanchi',
        riskName: 'No Formal Pilot Hardware Sponsor',
        category: 'INDUSTRY_SUPPORT',
        severity: 'HIGH',
        rootCause: 'Current breadboard prototype uses hobbyist sensors that will fail under monsoon conditions; industrial IP68 probes needed.',
        isMitigated: false
      },
      {
        id: 'risk-3',
        projectId: 'proj-smart-water-kanchi',
        riskName: 'Lack of Panchayat Valve Operator Protocol',
        category: 'PILOT_READINESS',
        severity: 'MEDIUM',
        rootCause: 'No direct partnership yet established with Kanchipuram Panchayat valve operator.',
        isMitigated: false
      }
    ],
    interventions: [
      {
        id: 'int-1',
        projectId: 'proj-smart-water-kanchi',
        riskId: 'risk-1',
        title: 'Connect with Senior Hydrologist Mentor',
        description: 'Assign Dr. Suresh Kumar (IIT Madras Water Resource Center) as technical domain advisor.',
        riskName: 'Missing Domain & Hydrology Mentorship',
        rootCause: 'Team needs advice on seasonal hard-rock aquifer drawdown patterns and sensor placement.',
        recommendedAction: 'Connect with Dr. Suresh Kumar (IIT Madras Hydrology Centre)',
        expectedScoreImprovement: 7,
        actionType: 'CONNECT_MENTOR',
        mentorId: 'user-dr-suresh',
        mentorName: 'Dr. Suresh Kumar',
        isApplied: false
      },
      {
        id: 'int-2',
        projectId: 'proj-smart-water-kanchi',
        riskId: 'risk-2',
        title: 'Partner with AquaTech Solutions for Industrial Sandbox',
        description: 'Secure 4 industrial-grade IP68 hydrostatic probes and LoRa base station from AquaTech CSR grant.',
        riskName: 'No Formal Pilot Hardware Sponsor',
        rootCause: 'Lab prototype needs ruggedized field-grade sensors.',
        recommendedAction: 'Connect with AquaTech Solutions for testbed hardware grant',
        expectedScoreImprovement: 9,
        actionType: 'PARTNER_INDUSTRY',
        partnerId: 'ind-aquatech',
        partnerName: 'AquaTech Solutions',
        isApplied: false
      },
      {
        id: 'int-3',
        projectId: 'proj-smart-water-kanchi',
        riskId: 'risk-3',
        title: 'Formalize Pilot MOU with Kanchipuram Panchayat',
        description: 'Request official pilot endorsement and assign village valve operator Sri Murugan to testing team.',
        riskName: 'Lack of Panchayat Valve Operator Protocol',
        rootCause: 'Need field access and local operator involvement for sustained adoption.',
        recommendedAction: 'Request pilot partnership with Kanchipuram Panchayat Council',
        expectedScoreImprovement: 6,
        actionType: 'SECURE_PILOT',
        partnerName: 'Kanchipuram Panchayat',
        isApplied: false
      }
    ],
    assets: [
      {
        id: 'asset-1',
        projectId: 'proj-smart-water-kanchi',
        assetType: 'CIRCUIT_SCHEMATIC',
        title: 'ESP32 LoRa Solar Node KiCad Schematics v1.2',
        uri: 'https://assets.problem2project.org/schematics/esp32_water_lora_v1.2.zip',
        description: 'Complete KiCad PCB layout with ultra-low-power sleep circuit and solar MPPT charger.',
        fileSizeBytes: 1420000,
        createdAt: '2026-08-20T10:00:00Z'
      },
      {
        id: 'asset-2',
        projectId: 'proj-smart-water-kanchi',
        assetType: 'SOURCE_CODE',
        title: 'FastAPI Telemetry Backend & Next.js Panchayat Dashboard',
        uri: 'https://github.com/rec-hydro/smart-village-water-monitor',
        description: 'Production-ready telemetry ingestion engine and Tamil audio alert dispatcher.',
        fileSizeBytes: 3840000,
        createdAt: '2026-08-22T14:00:00Z'
      }
    ],
    lessons: [
      {
        id: 'les-1',
        projectId: 'proj-smart-water-kanchi',
        projectTitle: 'Smart Village Water Monitor',
        whatWorked: 'LoRaWAN point-to-point packet transmission achieved 4.2 km range through rural tree canopy.',
        whatFailed: 'Ultrasonic sensors failed due to moisture condensation inside the tank dome; switched to submersible hydrostatic pressure sensors.',
        aiRecommendation: 'Stick strictly to submersible stainless-steel pressure transducers for all overhead tank water level measurement.'
      }
    ],
    createdAt: '2026-08-15T11:00:00Z',
    updatedAt: '2026-08-25T16:00:00Z'
  },
  {
    id: 'proj-vault-water-monitor-2024',
    title: 'Smart Village Water Monitor (Heritage Build 2024)',
    slug: 'smart-village-water-monitor-heritage-2024',
    description: 'An abandoned water telemetry system created by graduating REC batch of 2024. Contains functional hardware designs and 6 months of logged borewell telemetry data.',
    problemId: 'prob-water-kanchipuram',
    problemTitle: 'Seasonal Drinking Water Scarcity in Rural Hamlet Clusters',
    domain: 'Water Management',
    location: 'Kanchipuram District, Tamil Nadu',
    status: 'ABANDONED',
    survivalScore: {
      overallScore: 42,
      status: 'CRITICAL',
      teamCapability: 30,
      mentorSupport: 60,
      industrySupport: 20,
      pilotReadiness: 40,
      timeline: 10,
      technicalFeasibility: 75,
      communityValidation: 60,
      fundingReadiness: 30,
      aiExplanation: 'Project was abandoned at 65% completion after founding team members graduated and took campus placements.',
      projectedScoreAfterInterventions: 82
    },
    completionPercentage: 65,
    teamId: 'team-rec-alumni-2024',
    teamName: 'AquaPulse 2024 (Graduated)',
    memberCount: 4,
    repoUrl: 'https://github.com/problem2project-vault/smart-water-monitor-2024',
    milestones: [
      {
        id: 'vm1',
        projectId: 'proj-vault-water-monitor-2024',
        title: 'Hydrological Field Study & Baseline Survey',
        description: 'Surveyed 500 households in Kanchipuram.',
        orderIndex: 1,
        isCompleted: true,
        completedAt: '2024-03-10T00:00:00Z'
      },
      {
        id: 'vm2',
        projectId: 'proj-vault-water-monitor-2024',
        title: 'Hardware Circuit Board & Firmware (ESP32 GSM)',
        description: 'Fabricated 3 custom PCBs with SIM800L module.',
        orderIndex: 2,
        isCompleted: true,
        completedAt: '2024-04-15T00:00:00Z'
      },
      {
        id: 'vm3',
        projectId: 'proj-vault-water-monitor-2024',
        title: 'Panchayat Pilot Deployment & 90-Day Endurance Test',
        description: 'Never conducted due to graduation and lack of sensor weatherproofing.',
        orderIndex: 3,
        isCompleted: false
      }
    ],
    risks: [],
    interventions: [],
    assets: [
      {
        id: 'va-1',
        projectId: 'proj-vault-water-monitor-2024',
        assetType: 'CAD_DESIGN',
        title: '3D Printable Weatherproof Enclosure (IP66 Fusion 360)',
        uri: 'https://assets.problem2project.org/vault/water_enclosure_cad.stl',
        description: 'Complete 3D CAD files for pole-mounted solar telemetry box with silicone O-ring gasket.',
        fileSizeBytes: 8400000,
        createdAt: '2024-04-01T00:00:00Z'
      },
      {
        id: 'va-2',
        projectId: 'proj-vault-water-monitor-2024',
        assetType: 'DATASET',
        title: '180-Day Groundwater & Tank Drawdown Dataset (Kanchipuram)',
        uri: 'https://assets.problem2project.org/vault/kanchipuram_water_dataset_2024.csv',
        description: 'Hourly logs of water level, voltage, temperature, and pump runtime.',
        fileSizeBytes: 12500000,
        createdAt: '2024-05-01T00:00:00Z'
      },
      {
        id: 'va-3',
        projectId: 'proj-vault-water-monitor-2024',
        assetType: 'MENTOR_FEEDBACK',
        title: 'Dr. Suresh Kumar Hydrology Review Logs & Technical Notes',
        uri: 'https://assets.problem2project.org/vault/mentor_review_suresh_2024.pdf',
        description: 'Comprehensive recommendations on avoiding sensor bio-fouling and surge protection.',
        fileSizeBytes: 2100000,
        createdAt: '2024-05-15T00:00:00Z'
      }
    ],
    continuityRecord: {
      id: 'cont-water-2024',
      projectId: 'proj-vault-water-monitor-2024',
      isAvailableForAdoption: true,
      completionPercentage: 65,
      stoppedReason: 'Founding student team members graduated in May 2024 and transitioned to industry jobs.',
      inheritedCompleted: [
        'Complete baseline survey of 520 households in Kanchipuram',
        'ESP32 telemetry firmware and KiCad PCB schematics',
        '3D CAD IP66 pole-mount enclosure designs',
        '180-day hourly water level training dataset'
      ],
      inheritedRemaining: [
        'Replace legacy GSM module with low-power LoRaWAN transceiver',
        'Submersible pressure sensor integration & weatherproofing',
        'Live pilot deployment at Panchayat overhead tank site',
        'Panchayat valve operator Tamil audio notification box'
      ],
      adoptionCompatibility: 88,
      previousTeamSummary: 'Built by 4 final-year ECE/CSE students from REC. Excellent hardware documentation and dataset.',
      availableAssets: []
    },
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-05-30T00:00:00Z'
  },
  {
    id: 'proj-vault-pest-trap-2023',
    title: 'Autonomous Solar IoT Pest Trap for Delta Paddy',
    slug: 'autonomous-solar-pest-trap-2023',
    description: 'An IoT pheromone light trap with edge camera vision to photograph and count brown planthoppers in real-time. Paused due to battery supply chain constraints.',
    problemId: 'prob-agri-thanjavur',
    problemTitle: 'Pest Infestation & Blast Disease Detection for Smallholder Paddy Farmers',
    domain: 'Agriculture',
    location: 'Thanjavur District, Tamil Nadu',
    status: 'PAUSED',
    survivalScore: {
      overallScore: 52,
      status: 'AT_RISK',
      teamCapability: 45,
      mentorSupport: 70,
      industrySupport: 40,
      pilotReadiness: 50,
      timeline: 30,
      technicalFeasibility: 80,
      communityValidation: 65,
      fundingReadiness: 40,
      aiExplanation: 'Paused at 70% completion. Team developed computer vision model but lacked agricultural extension field deployment partner.',
      projectedScoreAfterInterventions: 85
    },
    completionPercentage: 70,
    teamId: 'team-agritech-srm-2023',
    teamName: 'AgriSense Lab (SRM)',
    memberCount: 3,
    repoUrl: 'https://github.com/problem2project-vault/solar-pest-trap',
    milestones: [],
    risks: [],
    interventions: [],
    assets: [
      {
        id: 'va-p1',
        projectId: 'proj-vault-pest-trap-2023',
        assetType: 'DATASET',
        title: 'Annotated Dataset of 14,000 Paddy Pest Images (YOLOv8)',
        uri: 'https://assets.problem2project.org/vault/paddy_pest_yolo_dataset.zip',
        description: 'Classes: Brown Planthopper, Green Leafhopper, Stem Borer, Gall Midge.',
        fileSizeBytes: 45000000,
        createdAt: '2023-11-01T00:00:00Z'
      }
    ],
    continuityRecord: {
      id: 'cont-pest-2023',
      projectId: 'proj-vault-pest-trap-2023',
      isAvailableForAdoption: true,
      completionPercentage: 70,
      stoppedReason: 'Team members shifted to master degree programs abroad; lack of local FPO field partner.',
      inheritedCompleted: [
        'Trained YOLOv8 edge pest classification model with 92.4% mAP',
        '14,000 image annotated dataset',
        'Solar charging circuit with LiFePO4 battery management'
      ],
      inheritedRemaining: [
        'Field enclosure fabrication resistant to farm mud and monsoon rain',
        'Integration with AgriVision FPO extension network in Thanjavur'
      ],
      adoptionCompatibility: 91,
      previousTeamSummary: 'High-performing mechatronics team from SRM. Outstanding computer vision models.',
      availableAssets: []
    },
    createdAt: '2023-08-01T00:00:00Z',
    updatedAt: '2023-12-15T00:00:00Z'
  },
  {
    id: 'proj-pilot-tiruvallur-water',
    title: 'Smart Water Monitoring & Leak Prevention Pilot',
    slug: 'smart-water-monitoring-tiruvallur-pilot',
    description: 'Completed 90-day pilot deployment across 3 peri-urban village hamlets in Tiruvallur with full verifiable IoT telemetry and Panchayat endorsement.',
    problemId: 'prob-water-kanchipuram',
    problemTitle: 'Seasonal Drinking Water Scarcity in Rural Hamlet Clusters',
    domain: 'Water Management',
    location: 'Tiruvallur District, Tamil Nadu',
    status: 'VERIFIED_IMPACT',
    survivalScore: {
      overallScore: 94,
      status: 'RESILIENT',
      teamCapability: 95,
      mentorSupport: 95,
      industrySupport: 90,
      pilotReadiness: 95,
      timeline: 90,
      technicalFeasibility: 95,
      communityValidation: 95,
      fundingReadiness: 90,
      aiExplanation: 'Exemplary project lifecycle: successfully transitioned from student prototype to verified community deployment with official Impact Passport.',
      projectedScoreAfterInterventions: 94
    },
    completionPercentage: 100,
    teamId: 'team-rec-water-pioneers',
    teamName: 'HydroVanguard REC',
    memberCount: 5,
    repoUrl: 'https://github.com/rec-hydro/tiruvallur-pilot-production',
    demoUrl: 'https://tiruvallur-water.gov.in',
    milestones: [],
    risks: [],
    interventions: [],
    assets: [],
    createdAt: '2025-09-01T00:00:00Z',
    updatedAt: '2026-02-28T00:00:00Z'
  }
];

export const DEMO_IMPACT_PASSPORTS: ImpactPassport[] = [
  {
    id: 'pass-tiruvallur-2026',
    projectId: 'proj-pilot-tiruvallur-water',
    projectTitle: 'Smart Water Monitoring & Leak Prevention System',
    problemTitle: 'Seasonal Drinking Water Scarcity & Unmonitored Distribution',
    domain: 'Water Management & Rural IoT',
    location: 'Tiruvallur District, Tamil Nadu',
    passportNumber: 'P2P-IMP-2026-TN-00892',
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
      primaryMetric: 'Water Wastage Reduction',
      primaryValue: '18.4%',
      beneficiariesCount: 1240,
      pilotDurationDays: 90,
      economicSavingINR: '₹4,80,000 / year saved in tanker logistics',
      carbonOffsetTons: '14.2 Tons CO2e saved'
    },
    cryptographicSeal: 'SHA256:8f4c9a2e61b78345d820e4b85c1791a82f34e6b907c1341a9bc412389d4ef67a',
    qrPayloadUrl: 'https://verify.problem2project.gov.in/passport/P2P-IMP-2026-TN-00892',
    issuedDate: '2026-03-01T10:00:00Z',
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
        role: 'VP Technology',
        name: 'Ramesh Varma',
        organization: 'AquaTech Solutions Pvt. Ltd.'
      },
      {
        role: 'Panchayat President',
        name: 'S. Rajasekaran',
        organization: 'Panchayat Union Council'
      }
    ]
  }
];
