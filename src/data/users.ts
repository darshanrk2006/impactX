import { User } from '../types';

export const DEMO_USERS: User[] = [
  {
    id: 'user-priya-raman',
    name: 'Priya Raman',
    email: 'priya.raman@kanchipanchayat.org',
    role: 'CITIZEN',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    bio: 'Panchayat Council Member & Rural Water Committee Lead representing 14 hamlets in Kanchipuram district.',
    organization: 'Kanchipuram Rural Development Forum',
    location: 'Kanchipuram District, Tamil Nadu',
    skills: ['Community Mobilization', 'Field Surveying', 'Local Governance', 'Grassroots Advocacy'],
    capabilities: {
      'Technical Skills': 15,
      'Domain Expertise': 70,
      'Field Access': 98,
      'Community Validation': 100,
      'UX Design': 20,
      'Business / Sustainability': 65,
      'Industry Support': 25
    },
    activeProjectsCount: 2
  },
  {
    id: 'user-arjun-kumar',
    name: 'Arjun Kumar',
    email: 'arjun.k@rec.edu.in',
    role: 'STUDENT',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    bio: 'Final Year CSE Undergrad @ Rajalakshmi Engineering College. Specializing in Edge AI, Deep Learning, and Computer Vision.',
    organization: 'Rajalakshmi Engineering College',
    department: 'Computer Science and Engineering',
    university: 'Rajalakshmi Engineering College',
    location: 'Chennai, Tamil Nadu',
    skills: ['PyTorch', 'Edge AI', 'TensorFlow Lite', 'Python', 'FastAPI', 'Next.js'],
    capabilities: {
      'Technical Skills': 95,
      'Domain Expertise': 35,
      'Field Access': 40,
      'Community Validation': 30,
      'UX Design': 75,
      'Business / Sustainability': 45,
      'Industry Support': 30
    },
    rating: 4.9,
    activeProjectsCount: 2
  },
  {
    id: 'user-meera-iyer',
    name: 'Meera Iyer',
    email: 'meera.i@rec.edu.in',
    role: 'STUDENT',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    bio: 'Third Year ECE Undergrad @ REC. Hardware hacker, LoRaWAN enthusiast, and embedded systems designer.',
    organization: 'Rajalakshmi Engineering College',
    department: 'Electronics & Communication Engineering',
    university: 'Rajalakshmi Engineering College',
    location: 'Chennai, Tamil Nadu',
    skills: ['ESP32', 'LoRaWAN', 'PCB Design', 'FreeRTOS', 'C/C++', 'Low Power Sensors'],
    capabilities: {
      'Technical Skills': 92,
      'Domain Expertise': 45,
      'Field Access': 50,
      'Community Validation': 40,
      'UX Design': 40,
      'Business / Sustainability': 35,
      'Industry Support': 25
    },
    rating: 4.8,
    activeProjectsCount: 1
  },
  {
    id: 'user-rahul-sharma',
    name: 'Rahul Sharma',
    email: 'rahul.s@rec.edu.in',
    role: 'STUDENT',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    bio: 'Final Year IT Undergrad @ REC. Cloud architecture, Next.js full-stack systems, and distributed telemetry pipelines.',
    organization: 'Rajalakshmi Engineering College',
    department: 'Information Technology',
    university: 'Rajalakshmi Engineering College',
    location: 'Chennai, Tamil Nadu',
    skills: ['Next.js', 'PostgreSQL', 'TypeScript', 'Docker', 'GCP', 'TailwindCSS'],
    capabilities: {
      'Technical Skills': 90,
      'Domain Expertise': 30,
      'Field Access': 35,
      'Community Validation': 35,
      'UX Design': 85,
      'Business / Sustainability': 55,
      'Industry Support': 35
    },
    rating: 4.7,
    activeProjectsCount: 2
  },
  {
    id: 'user-dr-anitha',
    name: 'Dr. Anitha K.',
    email: 'anitha.k@rec.edu.in',
    role: 'UNIVERSITY_COORDINATOR',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80',
    bio: 'Dean of Innovation & Research at REC. Steering committee chair for SIH and student entrepreneurship incubators.',
    organization: 'Rajalakshmi Engineering College',
    department: 'Office of Innovation & R&D',
    university: 'Rajalakshmi Engineering College',
    location: 'Chennai, Tamil Nadu',
    skills: ['Academic Administration', 'R&D Grant Management', 'SIH Mentorship', 'IPR Filing'],
    capabilities: {
      'Technical Skills': 75,
      'Domain Expertise': 85,
      'Field Access': 80,
      'Community Validation': 85,
      'UX Design': 60,
      'Business / Sustainability': 90,
      'Industry Support': 95
    },
    rating: 5.0,
    activeProjectsCount: 12
  },
  {
    id: 'user-aquatech',
    name: 'AquaTech Solutions (R&D)',
    email: 'partner-rd@aquatechsolutions.in',
    role: 'INDUSTRY_PARTNER',
    avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150&auto=format&fit=crop&q=80',
    bio: 'Leading environmental instrumentation & industrial IoT water sensor manufacturer offering pilot sandbox environments.',
    organization: 'AquaTech Solutions Pvt. Ltd.',
    department: 'Smart Water Systems Division',
    location: 'Siruseri IT Park, Chennai, Tamil Nadu',
    skills: ['Water Quality Sensors', 'Industrial IoT', 'Field Deployment', 'Commercialization', 'CSR Grants'],
    capabilities: {
      'Technical Skills': 92,
      'Domain Expertise': 95,
      'Field Access': 90,
      'Community Validation': 70,
      'UX Design': 65,
      'Business / Sustainability': 98,
      'Industry Support': 100
    },
    rating: 4.9,
    activeProjectsCount: 5
  },
  {
    id: 'user-dr-suresh',
    name: 'Dr. Suresh Kumar',
    email: 'suresh.kumar@iitm.ac.in',
    role: 'MENTOR',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    bio: 'Senior Hydrologist & Professor of Civil & Water Resource Engineering at IIT Madras. 22+ years field research.',
    organization: 'Centre for Water Resources, IIT Madras',
    department: 'Civil & Water Resources Engineering',
    university: 'IIT Madras',
    location: 'Chennai, Tamil Nadu',
    skills: ['Hydrology', 'Groundwater Hydrogeology', 'Water Treatment', 'Panchayat Water Audits', 'Sensor Placement'],
    capabilities: {
      'Technical Skills': 80,
      'Domain Expertise': 100,
      'Field Access': 90,
      'Community Validation': 85,
      'UX Design': 40,
      'Business / Sustainability': 80,
      'Industry Support': 88
    },
    rating: 4.95,
    activeProjectsCount: 4
  },
  {
    id: 'user-admin',
    name: 'National SIH Administrator',
    email: 'admin@problem2project.gov.in',
    role: 'ADMIN',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    bio: 'Ministry of Education Innovation Cell (MIC) & Smart India Hackathon Central Oversight Council.',
    organization: 'AICTE Innovation Cell / MoE',
    department: 'Smart India Hackathon Operations',
    location: 'New Delhi, India',
    skills: ['National Policy', 'Hackathon Oversight', 'Duplicate Detection', 'Impact Auditing'],
    capabilities: {
      'Technical Skills': 85,
      'Domain Expertise': 90,
      'Field Access': 90,
      'Community Validation': 90,
      'UX Design': 80,
      'Business / Sustainability': 95,
      'Industry Support': 100
    },
    rating: 5.0,
    activeProjectsCount: 47
  }
];

export const STUDENT_ROSTER: User[] = [
  ...DEMO_USERS.filter(u => u.role === 'STUDENT'),
  {
    id: 'user-kavita-menon',
    name: 'Kavita Menon',
    email: 'kavita.m@annauniv.edu',
    role: 'STUDENT',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bio: 'Civil & Environmental Engineering Postgrad @ Anna University. Hydrology mapping & soil salinity analysis.',
    organization: 'Anna University, Guindy',
    department: 'Civil Engineering',
    university: 'Anna University',
    location: 'Chennai, Tamil Nadu',
    skills: ['Water Quality Testing', 'GIS Mapping', 'Hydrology Modeling', 'Field Sampling'],
    capabilities: {
      'Technical Skills': 65,
      'Domain Expertise': 95,
      'Field Access': 88,
      'Community Validation': 75,
      'UX Design': 35,
      'Business / Sustainability': 60,
      'Industry Support': 40
    },
    rating: 4.85,
    activeProjectsCount: 1
  },
  {
    id: 'user-vikram-singh',
    name: 'Vikram Singh',
    email: 'vikram.s@srmist.edu.in',
    role: 'STUDENT',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    bio: 'Agritech & Robotics undergrad @ SRM. Drone crop spraying, multispectral imaging, and thermal sensors.',
    organization: 'SRM Institute of Science & Technology',
    department: 'Mechatronics',
    university: 'SRM Institute',
    location: 'Kattankulathur, Tamil Nadu',
    skills: ['Drone Autopilot', 'Multispectral Cameras', 'ROS2', 'Embedded Edge AI'],
    capabilities: {
      'Technical Skills': 88,
      'Domain Expertise': 80,
      'Field Access': 70,
      'Community Validation': 50,
      'UX Design': 55,
      'Business / Sustainability': 60,
      'Industry Support': 45
    },
    rating: 4.75,
    activeProjectsCount: 1
  }
];
