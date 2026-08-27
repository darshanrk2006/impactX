import { ProblemDNA, AdaptiveQuestion, SeverityLevel, UrgencyLevel } from '../types';

export interface ExtractedEntities {
  issueSummary: string;
  domain: string;
  location: string;
  affectedCount: number;
  severity: SeverityLevel;
  urgency: UrgencyLevel;
  stakeholders: string[];
  constraints: string[];
  requiredCapabilities: Record<string, number>;
  rootCauseConfidence: number;
  completenessScore: number;
  missingFields: string[];
}

export function analyzeProblemDescription(rawText: string, answersMap: Record<string, string> = {}): ExtractedEntities {
  const text = (rawText + ' ' + Object.values(answersMap).join(' ')).toLowerCase();
  
  // Domain detection
  let domain = 'Civic & Infrastructure';
  let issueSummary = 'Community Civic Challenge';
  let capabilities: Record<string, number> = {
    'Technical Skills': 60,
    'Field Validation': 70,
    'Community Validation': 80,
    'UX Design': 50,
    'Domain Expertise': 70,
    'Industry Support': 50
  };

  if (text.includes('water') || text.includes('scarcity') || text.includes('borewell') || text.includes('tank') || text.includes('drinking')) {
    domain = 'Water Management';
    issueSummary = 'Seasonal Drinking Water Scarcity & Unmonitored Distribution';
    capabilities = {
      'IoT & Embedded Systems': 80,
      'Water Resource Engineering': 90,
      'AI/ML & Data Analysis': 75,
      'UX & Community Design': 65,
      'Field Validation': 90,
      'Industry Pilot Support': 70,
      'Business / Sustainability': 60
    };
  } else if (text.includes('crop') || text.includes('pest') || text.includes('farm') || text.includes('paddy') || text.includes('agriculture')) {
    domain = 'Agriculture';
    issueSummary = 'Crop Disease & Pest Outbreak Early Detection';
    capabilities = {
      'AI/ML & Computer Vision': 95,
      'Agricultural Science & Entomology': 90,
      'Mobile App (Offline TFLite)': 85,
      'Vernacular UX Design': 80,
      'Field Extension & FPO Access': 90,
      'Agritech Industry Mentorship': 75
    };
  } else if (text.includes('health') || text.includes('hospital') || text.includes('mother') || text.includes('child') || text.includes('immuniz') || text.includes('doctor')) {
    domain = 'Healthcare';
    issueSummary = 'Primary Healthcare Follow-Up & Maternal Tracking Gap';
    capabilities = {
      'Health Informatics': 90,
      'Mobile Development (Offline First)': 90,
      'UX Design for Low-Literacy': 85,
      'Public Health Field Research': 95,
      'Clinical Compliance': 80
    };
  } else if (text.includes('waste') || text.includes('food') || text.includes('garbage') || text.includes('plastic') || text.includes('compost')) {
    domain = 'Environment';
    issueSummary = 'Decentralized Waste Diversion & Resource Recovery';
    capabilities = {
      'Predictive AI & Time-Series Forecasting': 85,
      'IoT Load Cell & Sensors': 80,
      'Environmental Engineering': 75,
      'Web Platform & App': 70,
      'Institutional Policy Support': 60
    };
  } else if (text.includes('flood') || text.includes('cyclone') || text.includes('disaster') || text.includes('inundat') || text.includes('warning')) {
    domain = 'Public Safety';
    issueSummary = 'Hyperlocal Flash Flood Early Warning & River Telemetry';
    capabilities = {
      'IoT Telemetry & Hydrostatic Sensors': 90,
      'RF & Long-Range LoRa/VHF': 95,
      'Hydraulic Flow Modeling': 80,
      'Disaster Management Protocol': 85,
      'Community Drill Validation': 90
    };
  }

  // Location detection
  let location = 'Tamil Nadu, India';
  if (text.includes('kanchipuram') || text.includes('kanchi')) location = 'Kanchipuram District, Tamil Nadu';
  else if (text.includes('thanjavur') || text.includes('cauvery')) location = 'Thanjavur District, Tamil Nadu';
  else if (text.includes('villupuram')) location = 'Villupuram District, Tamil Nadu';
  else if (text.includes('cuddalore')) location = 'Cuddalore Coastal Belt, Tamil Nadu';
  else if (text.includes('chennai')) location = 'Chennai, Tamil Nadu';
  else if (text.includes('vellore')) location = 'Vellore District, Tamil Nadu';

  // Affected population
  let affectedCount = 1500;
  if (text.includes('2400') || text.includes('2,400') || text.includes('4 hamlet')) affectedCount = 2400;
  else if (text.includes('8500') || text.includes('8,500')) affectedCount = 8500;
  else if (text.includes('3800') || text.includes('3,800')) affectedCount = 3800;
  else if (text.includes('42000') || text.includes('42,000')) affectedCount = 42000;
  else if (text.includes('16000') || text.includes('16,000')) affectedCount = 16000;
  else if (answersMap['affected_population']) {
    const matched = answersMap['affected_population'].match(/\d+/g);
    if (matched) affectedCount = parseInt(matched.join(''), 10) || 1500;
  }

  // Severity & Urgency
  let severity: SeverityLevel = 'HIGH';
  let urgency: UrgencyLevel = 'HIGH';
  if (text.includes('critical') || text.includes('emergency') || text.includes('flood') || text.includes('maternal')) {
    severity = 'CRITICAL';
    urgency = text.includes('flood') ? 'IMMEDIATE' : 'HIGH';
  } else if (text.includes('food waste') || text.includes('moderate')) {
    severity = 'MEDIUM';
    urgency = 'MEDIUM';
  }

  // Stakeholders
  const stakeholders = [
    'Directly Affected Community Members',
    'Local Gram Panchayat / Municipal Ward',
    'District Administrative Bodies',
    'Field Extension & Service Operators'
  ];

  // Constraints
  const constraints = [
    'Intermittent power & electrical surges',
    'Low cellular network bandwidth (2G / Edge)',
    'Sub-₹25,000 deployment budget per site',
    'Local operator vernacular language requirement'
  ];

  // Missing fields checking
  const missingFields: string[] = [];
  if (!answersMap['affected_population'] && !text.match(/\d+\s*(people|villagers|families|farmers)/)) {
    missingFields.push('Exact population and household breakdown');
  }
  if (!answersMap['seasonality'] && !text.includes('summer') && !text.includes('year-round') && !text.includes('monsoon')) {
    missingFields.push('Seasonality & temporal occurrence');
  }
  if (!answersMap['existing_infra'] && !text.includes('borewell') && !text.includes('tank') && !text.includes('infrastructure')) {
    missingFields.push('Audit of existing physical assets');
  }
  if (!answersMap['previous_attempts'] && !text.includes('failed') && !text.includes('attempt') && !text.includes('tried')) {
    missingFields.push('History of previous solution attempts');
  }
  if (!answersMap['connectivity_power'] && !text.includes('power') && !text.includes('internet') && !text.includes('network')) {
    missingFields.push('Power grid and cellular connectivity constraints');
  }
  if (!answersMap['maintenance_ownership'] && !text.includes('operator') && !text.includes('panchayat') && !text.includes('responsible')) {
    missingFields.push('Operational maintenance ownership protocol');
  }

  // Completeness score
  const totalFields = 6;
  const answeredCount = totalFields - missingFields.length;
  const completenessScore = Math.min(95, Math.max(35, Math.round(35 + (answeredCount / totalFields) * 55)));
  const rootCauseConfidence = Math.min(96, Math.max(50, Math.round(45 + (answeredCount / totalFields) * 45)));

  return {
    issueSummary,
    domain,
    location,
    affectedCount,
    severity,
    urgency,
    stakeholders,
    constraints,
    requiredCapabilities: capabilities,
    rootCauseConfidence,
    completenessScore,
    missingFields
  };
}

export function generateAdaptiveQuestions(domain: string): AdaptiveQuestion[] {
  if (domain === 'Water Management') {
    return [
      {
        id: 'q-pop',
        problemId: '',
        questionText: 'Approximately how many people and households in your hamlet clusters are directly affected by this scarcity?',
        fieldTarget: 'affected_population',
        category: 'Population',
        suggestedAnswers: ['Under 500 people', '1,000 - 3,000 people (approx 4 hamlets)', '5,000+ people across the block'],
        confidenceGain: 15,
        orderIndex: 1
      },
      {
        id: 'q-seas',
        problemId: '',
        questionText: 'Does this water crisis occur only during peak summer months (April-July) or is it year-round?',
        fieldTarget: 'seasonality',
        category: 'Seasonality',
        suggestedAnswers: ['Strictly peak summer (May-July)', 'Year-round erratic distribution', 'Post-monsoon pipeline leaks'],
        confidenceGain: 12,
        orderIndex: 2
      },
      {
        id: 'q-infra',
        problemId: '',
        questionText: 'What water infrastructure currently exists in the village (e.g. overhead tanks, deep borewells, public taps)?',
        fieldTarget: 'existing_infra',
        category: 'Infrastructure',
        suggestedAnswers: ['2 Overhead tanks (50kL) and 4 deep borewells', 'Single community open well + tanker trucks', 'River intake pump station with pipeline'],
        confidenceGain: 18,
        orderIndex: 3
      },
      {
        id: 'q-att',
        problemId: '',
        questionText: 'Has any technology or monitoring solution been tried before by the Panchayat or previous student teams?',
        fieldTarget: 'previous_attempts',
        category: 'Attempts',
        suggestedAnswers: ['Ultrasonic GSM tank sensor (failed due to battery/power outage)', 'Manual tanker token system', 'No digital solutions attempted before'],
        confidenceGain: 16,
        orderIndex: 4
      },
      {
        id: 'q-conn',
        problemId: '',
        questionText: 'What are the ground constraints regarding electrical power reliability and internet connectivity at the tank sites?',
        fieldTarget: 'connectivity_power',
        category: 'Connectivity',
        suggestedAnswers: ['Intermittent 3-phase grid power (4hr cuts) + weak 2G signal', 'Reliable solar power available + 4G network', 'Completely off-grid with no mobile coverage'],
        confidenceGain: 15,
        orderIndex: 5
      },
      {
        id: 'q-maint',
        problemId: '',
        questionText: 'Who is directly responsible for operating pumps, fixing valves, and maintaining local water assets?',
        fieldTarget: 'maintenance_ownership',
        category: 'Maintenance',
        suggestedAnswers: ['Panchayat appointed valve operator (needs simple tools)', 'Volunteer village water committee', 'State TWAD board engineers (visits monthly)'],
        confidenceGain: 12,
        orderIndex: 6
      }
    ];
  }

  // Generic fallback adaptive questions for any societal problem
  return [
    {
      id: 'q-g-1',
      problemId: '',
      questionText: 'Approximately how many citizens or households are directly impacted by this problem in your area?',
      fieldTarget: 'affected_population',
      category: 'Population',
      suggestedAnswers: ['100 - 500 people', '1,000 - 5,000 people', '10,000+ community members'],
      confidenceGain: 15,
      orderIndex: 1
    },
    {
      id: 'q-g-2',
      problemId: '',
      questionText: 'How frequently does this challenge occur, and what is its seasonal pattern?',
      fieldTarget: 'seasonality',
      category: 'Seasonality',
      suggestedAnswers: ['Continuous daily challenge', 'Seasonal / Weather-dependent', 'Occurs during peak economic or harvest cycles'],
      confidenceGain: 12,
      orderIndex: 2
    },
    {
      id: 'q-g-3',
      problemId: '',
      questionText: 'What physical infrastructure, facilities, or equipment currently exist on the ground?',
      fieldTarget: 'existing_infra',
      category: 'Infrastructure',
      suggestedAnswers: ['Basic municipal / panchayat facilities exist', 'Completely undeveloped ground conditions', 'Partial legacy equipment available'],
      confidenceGain: 18,
      orderIndex: 3
    },
    {
      id: 'q-g-4',
      problemId: '',
      questionText: 'Have any previous projects, policies, or student prototypes attempted to solve this?',
      fieldTarget: 'previous_attempts',
      category: 'Attempts',
      suggestedAnswers: ['Previous manual initiative failed due to high cost', 'Student pilot was abandoned after graduation', 'Never formally attempted before'],
      confidenceGain: 16,
      orderIndex: 4
    },
    {
      id: 'q-g-5',
      problemId: '',
      questionText: 'What are the main ground constraints (e.g. power cuts, internet connectivity, hardware budget, literacy)?',
      fieldTarget: 'connectivity_power',
      category: 'Connectivity',
      suggestedAnswers: ['Low power & limited network connectivity', 'High humidity / extreme weather conditions', 'Low digital literacy requiring vernacular voice UI'],
      confidenceGain: 15,
      orderIndex: 5
    },
    {
      id: 'q-g-6',
      problemId: '',
      questionText: 'Who will be the primary on-ground custodian or operational owner of the finished solution?',
      fieldTarget: 'maintenance_ownership',
      category: 'Maintenance',
      suggestedAnswers: ['Local Panchayat / Community Organization', 'Public Institution Staff', 'Self-Help Group (SHG) / Farmers Collective'],
      confidenceGain: 12,
      orderIndex: 6
    }
  ];
}
