import { UniversityPartner, IndustryPartner } from '../types';

export const UNIVERSITIES: UniversityPartner[] = [
  {
    id: 'univ-rec',
    name: 'Rajalakshmi Engineering College',
    code: 'REC-2114',
    location: 'Thandalam, Chennai',
    state: 'Tamil Nadu',
    coordinatorName: 'Dr. Anitha K.',
    coordinatorEmail: 'anitha.k@rec.edu.in',
    researchCenters: [
      'Centre for Edge Computing & AI',
      'IoT Systems & Embedded Hardware Lab',
      'Renewable Energy & Water Innovation Cell'
    ],
    focusAreas: ['Edge AI', 'Water Resource Engineering', 'Clean Energy', 'Healthcare Devices'],
    verifiedProjectsCount: 14,
    availableMentorsCount: 18,
    studentCount: 450,
    badge: 'SIH Top Nodal Center'
  },
  {
    id: 'univ-anna',
    name: 'Anna University (CEG Campus)',
    code: 'AU-0001',
    location: 'Guindy, Chennai',
    state: 'Tamil Nadu',
    coordinatorName: 'Dr. R. Shanmugam',
    coordinatorEmail: 'shanmugam.r@annauniv.edu',
    researchCenters: [
      'Centre for Water Resources (CWR)',
      'Institute of Remote Sensing',
      'Environmental Engineering Labs'
    ],
    focusAreas: ['Civil & Hydrology Engineering', 'Remote Sensing', 'Smart Agriculture'],
    verifiedProjectsCount: 28,
    availableMentorsCount: 32,
    studentCount: 820,
    badge: 'Premier State Research Hub'
  },
  {
    id: 'univ-iitm',
    name: 'Indian Institute of Technology Madras',
    code: 'IITM-IN',
    location: 'Adyar, Chennai',
    state: 'Tamil Nadu',
    coordinatorName: 'Prof. V. Kamakoti',
    coordinatorEmail: 'dean-icmr@iitm.ac.in',
    researchCenters: [
      'Robert Bosch Centre for Data Science & AI',
      'International Centre for Clean Water (ICCW)',
      'Rural Technology Action Group (RuTAG)'
    ],
    focusAreas: ['Deep Tech', 'Clean Water', 'Deep Learning', 'Rural Electrification'],
    verifiedProjectsCount: 42,
    availableMentorsCount: 50,
    studentCount: 1200,
    badge: 'Institute of National Importance'
  },
  {
    id: 'univ-srm',
    name: 'SRM Institute of Science & Technology',
    code: 'SRM-IST',
    location: 'Kattankulathur, Chengalpattu',
    state: 'Tamil Nadu',
    coordinatorName: 'Dr. S. Ponnusamy',
    coordinatorEmail: 'director.research@srmist.edu.in',
    researchCenters: [
      'Centre for Autonomous Robotics',
      'Biomedical Engineering Incubation Lab',
      'Smart Farming & Agritech Testing Ground'
    ],
    focusAreas: ['Agritech', 'Drones & Robotics', 'Assistive Devices', 'Smart Grid'],
    verifiedProjectsCount: 19,
    availableMentorsCount: 22,
    studentCount: 600,
    badge: 'Innovation Incubator'
  }
];

export const INDUSTRY_PARTNERS: IndustryPartner[] = [
  {
    id: 'ind-aquatech',
    name: 'AquaTech Solutions Pvt. Ltd.',
    sector: 'Water Management & Industrial IoT',
    location: 'Siruseri IT Park, Chennai, Tamil Nadu',
    contactPerson: 'Ramesh Varma (VP Innovation)',
    contactEmail: 'partner-rd@aquatechsolutions.in',
    pilotFacilities: [
      'Kanchipuram Surface Water Testbed (12 Village Nodes)',
      'Chennai Urban Desalination & Flow Testing Facility',
      'LoRaWAN Low-Power Sensor Telemetry Gateway'
    ],
    grantBudgetINR: 2500000,
    techCapabilities: [
      'Industrial Flow & Pressure Sensors',
      'Water Contamination Spectrometry',
      'Panchayat Edge Gateway Hardware',
      'Cloud Analytics Pipeline'
    ],
    activePilots: 5,
    openChallengesCount: 3,
    aiMatchRationale: 'Recommended because the seasonal drinking water challenge requires field-grade water flow sensors, panchayat deployment infrastructure, and pilot funding.',
    badge: 'Platinum SIH Industry Sponsor'
  },
  {
    id: 'ind-greengrid',
    name: 'GreenGrid Systems',
    sector: 'Clean Energy & Smart Microgrids',
    location: 'Electronic City, Bengaluru, Karnataka',
    contactPerson: 'Sunita Rao (Director of Sustainability)',
    contactEmail: 'sunita.rao@greengridsystems.com',
    pilotFacilities: [
      'Rural Microgrid Solar Sandbox (Dharmapuri)',
      'Battery Storage Degradation Simulator'
    ],
    grantBudgetINR: 1800000,
    techCapabilities: ['Solar Inverters', 'Smart Metering', 'Lithium Battery Management', 'Demand Forecasting'],
    activePilots: 3,
    openChallengesCount: 2,
    aiMatchRationale: 'Matches energy transition and rural solar cold-storage challenges with hardware grants and firmware validation.',
    badge: 'CleanTech Innovator'
  },
  {
    id: 'ind-agrivision',
    name: 'AgriVision Technologies',
    sector: 'Agricultural AI & Precision Farming',
    location: 'Coimbatore, Tamil Nadu',
    contactPerson: 'Dr. Balaji Swaminathan (CTO)',
    contactEmail: 'partnerships@agrivisiontech.io',
    pilotFacilities: [
      '50-Acre Paddy & Cotton Test Farm (Thanjavur Delta)',
      'Automated Drone Hangar & Spectral Sensor Array'
    ],
    grantBudgetINR: 1500000,
    techCapabilities: ['Pest Classification Models', 'Multispectral NDVI Analysis', 'Soil Nitrogen NIR Probes'],
    activePilots: 4,
    openChallengesCount: 4,
    aiMatchRationale: 'High alignment with crop disease and pest outbreak challenges across Tamil Nadu agricultural districts.',
    badge: 'Agritech Pioneer'
  },
  {
    id: 'ind-medpulse',
    name: 'MedPulse Diagnostics',
    sector: 'Point-of-Care Healthcare & Telemedicine',
    location: 'Tidel Park, Chennai, Tamil Nadu',
    contactPerson: 'Dr. Gayathri Raman (Medical Devices Lead)',
    contactEmail: 'gayathri.r@medpulsediag.org',
    pilotFacilities: [
      'Villupuram Primary Health Centre (PHC) Telemedicine Kiosks',
      'Clinical Validation & Ethics Committee Testing Sandbox'
    ],
    grantBudgetINR: 2000000,
    techCapabilities: ['Portable ECG/SpO2 Modules', 'Offline EMR Synchronization', 'ICMR-Compliant Data Security'],
    activePilots: 3,
    openChallengesCount: 2,
    aiMatchRationale: 'Provides clinical validation and PHC pilot access for rural maternal health and chronic disease follow-up projects.',
    badge: 'Healthcare Impact Partner'
  }
];
