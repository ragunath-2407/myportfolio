export interface ProjectDetailsSpec {
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  objectives: string[];
  hardwareComponents: { component: string; specification: string }[];
  workingPrinciple: string[];
  expectedOutcome: string[];
  futureEnhancements: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Environmental Monitoring' | 'Automation' | 'IoT and Embedded Systems';
  projectType?: string;
  detailSlug?: string;
  technologies: string[];
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  architectureSteps: { stage: string; detail: string }[];
  repoNote: string;
  detailsPage?: ProjectDetailsSpec;
}

export interface SkillItem {
  name: string;
  category: 'Programming' | 'Technical Domains';
  context: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  details: string;
}

export interface HackathonItem {
  id: string;
  name: string;
  organizer: string;
  dates: string;
  role: string;
  format: string;
}

export const PROFILE_DATA = {
  name: 'Ragunath M',
  title: 'Electronics and Communication Engineering Student | Embedded Systems & IoT Enthusiast',
  about:
    'I am an Electronics and Communication Engineering undergraduate at V.S.B Engineering College, Karur. I have hands-on internship experience in Embedded Systems and IoT. I am passionate about Embedded Systems, VLSI, Hardware Design, and developing innovative real-world technology solutions.',
  typingRoles: [
    'Embedded Systems Enthusiast',
    'IoT Developer',
    'Electronics Engineer',
    'Hardware Design Enthusiast',
  ],
  profileImage: '/assets/aistudio/image_43adb398.png',
  heroWorkspaceImage: '/src/assets/images/hero_hardware_bench_1797251973519.jpg',
  resumePdfUrl: '/resume/Ragunath_M_Resume.pdf',
  email: 'ragunathmlx@gmail.com',
  linkedin: 'https://linkedin.com/in/ragunath-m-601a0b3aa',
  github: 'https://github.com/ragunath-2407',
  location: 'Karur, Tamil Nadu',
};

export const EDUCATION_DATA = {
  schoolName: 'Sri Aanoor Vidyalaya Matric Hr Sec School',
  schoolTimeline: [
    {
      id: 'sslc-10th',
      level: 'SSLC (10th Standard)',
      school: 'Sri Aanoor Vidyalaya Matric Hr Sec School',
      yearOfPassing: '2023',
      percentage: '81%',
      marks: '405/500',
      group: null as string | null,
    },
    {
      id: 'hsc-12th',
      level: 'HSC (12th Standard)',
      school: 'Sri Aanoor Vidyalaya Matric Hr Sec School',
      yearOfPassing: '2025',
      percentage: '70%',
      marks: '420/600',
      group: 'Computer Science and Mathematics',
    },
  ],
  degree: 'B.E. Electronics and Communication Engineering',
  college: 'V.S.B Engineering College, Karur',
  expectedGraduation: '2029',
  timeline: [
    {
      id: 'degree-enrollment',
      period: '2025 – 2029 (Expected)',
      heading: 'B.E. Electronics and Communication Engineering',
      institution: 'V.S.B Engineering College, Karur',
      metricLabel: 'Academic Track',
      metricValue: 'Undergraduate Program',
      summary:
        'Pursuing core coursework in electronics, digital logic, embedded microcontrollers, VLSI fundamentals, and hardware system design.',
    },
    {
      id: 'semester-2',
      period: 'Semester 2',
      heading: 'Second Semester Academic Standing',
      institution: 'V.S.B Engineering College, Karur',
      metricLabel: 'CGPA',
      metricValue: '7.57',
      summary:
        'Continued engineering coursework alongside participation in practical hardware prototyping and technical workshops.',
    },
    {
      id: 'semester-1',
      period: 'Semester 1',
      heading: 'First Semester Academic Standing',
      institution: 'V.S.B Engineering College, Karur',
      metricLabel: 'CGPA',
      metricValue: '7.67',
      summary:
        'Built foundational competence in engineering mathematics, C programming, and core physics and circuit principles.',
    },
  ],
};

export const SKILLS_DATA: SkillItem[] = [
  {
    name: 'Embedded C',
    category: 'Programming',
    context: 'Firmware logic for microcontroller peripherals, ADC sensor reads, LCD output, and relay actuation.',
  },
  {
    name: 'C',
    category: 'Programming',
    context: 'Structured procedural programming, memory-aware problem solving, and foundational embedded coding.',
  },
  {
    name: 'C++',
    category: 'Programming',
    context: 'Object-oriented programming concepts and microcontroller library integration.',
  },
  {
    name: 'Python',
    category: 'Programming',
    context: 'Scripting, data handling, and technical computing fundamentals.',
  },
  {
    name: 'Java',
    category: 'Programming',
    context: 'Core object-oriented software development principles and structured application design.',
  },
  {
    name: 'Embedded Systems',
    category: 'Technical Domains',
    context: 'Microcontroller-based system architecture, real-time monitoring loops, and hardware control.',
  },
  {
    name: 'Internet of Things (IoT)',
    category: 'Technical Domains',
    context: 'Connecting field sensors to remote monitoring dashboards for live environmental visibility.',
  },
  {
    name: 'VLSI',
    category: 'Technical Domains',
    context: 'Academic focus and strong interest in Very Large Scale Integration and digital circuit design.',
  },
  {
    name: 'Hardware Design',
    category: 'Technical Domains',
    context: 'Circuit breadboarding, power and relay switching stages, and practical prototype integration.',
  },
  {
    name: 'Sensor Interfacing',
    category: 'Technical Domains',
    context: 'Interfacing MQ-series gas sensors, DHT temperature/humidity modules, and soil moisture probes.',
  },
];

export const EXPERIENCE_DATA = {
  role: 'Embedded Systems & IoT Intern',
  organization: 'Litz Tech',
  duration: '5 June 2026 – 22 June 2026',
  highlights: [
    'Gained hands-on experience with microcontroller-based hardware.',
    'Learned sensor interfacing.',
    'Worked with Embedded Systems and IoT concepts.',
    'Awarded an internship certificate for excellent attendance, punctuality, and professionalism.',
  ],
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'air-quality-monitoring',
    title: 'Air Quality Monitoring System',
    category: 'Environmental Monitoring',
    technologies: ['Embedded C', 'ESP32/Arduino', 'MQ-series gas sensor', 'DHT sensor', 'IoT'],
    description: 'IoT-based system measuring gas levels, temperature, and humidity in real time.',
    features: [
      'Real-time environmental monitoring.',
      'LCD display readings.',
      'Remote dashboard monitoring.',
      'Early identification of poor air quality.',
    ],
    image: '/src/assets/images/project_air_quality_1797251973771.jpg',
    imageAlt:
      'Air Quality Monitoring System hardware prototype featuring an ESP32 board, MQ-series gas sensor, DHT sensor, and illuminated LCD display on a workbench',
    architectureSteps: [
      { stage: 'Sensing Layer', detail: 'MQ-series gas sensor and DHT sensor sample ambient air, temperature, and humidity.' },
      { stage: 'Processing Unit', detail: 'ESP32 / Arduino reads sensor signals via Embedded C firmware.' },
      { stage: 'Local Readout', detail: 'Live environmental metrics rendered directly on the LCD display.' },
      { stage: 'IoT Telemetry', detail: 'Data forwarded to a remote dashboard for early identification of poor air quality.' },
    ],
    repoNote: 'Repository and live dashboard links will be added once published.',
  },
  {
    id: 'smart-irrigation',
    title: 'Smart Irrigation System',
    category: 'Automation',
    technologies: ['Embedded C', 'ESP32/Arduino', 'Soil Moisture Sensor', 'Relay', 'Water Pump'],
    description: 'Automated irrigation system based on soil moisture levels.',
    features: [
      'Soil moisture monitoring.',
      'Automatic irrigation.',
      'Relay-controlled water pump.',
      'Reduces water wastage and manual effort.',
    ],
    image: '/src/assets/images/project_smart_irrigation_1797251973209.jpg',
    imageAlt:
      'Smart Irrigation System prototype showing an ESP32 board wired to a soil moisture sensor in a potted plant, relay module, and compact water pump',
    architectureSteps: [
      { stage: 'Moisture Sensing', detail: 'Soil moisture sensor continuously measures volumetric water level in the soil.' },
      { stage: 'Threshold Logic', detail: 'ESP32 / Arduino compares readings against dry-soil thresholds in Embedded C.' },
      { stage: 'Switching Stage', detail: 'Relay module safely switches power to the water pump when moisture drops.' },
      { stage: 'Automated Output', detail: 'Water pump delivers irrigation automatically, cutting wastage and manual effort.' },
    ],
    repoNote: 'Repository and hardware demonstration links will be added once published.',
  },
  {
    id: 'smart-forest-fire-early-detection',
    title: 'Smart Forest Fire Early Detection and Alert System',
    category: 'IoT and Embedded Systems',
    projectType: 'Hardware Prototype',
    detailSlug: 'smart-forest-fire-early-detection',
    technologies: [
      'Embedded Systems',
      'Internet of Things (IoT)',
      'Microcontroller-based development',
      'Sensor Interfacing',
      'Embedded C / C++',
    ],
    description:
      'An IoT-based hardware project designed to identify potential forest fire conditions at an early stage and provide alerts.',
    features: [
      'Environmental monitoring.',
      'Early warning mechanism.',
      'Sensor-based detection.',
      'Hardware-based alert system.',
      'IoT-based monitoring concept.',
    ],
    image: '',
    imageAlt:
      'Hardware prototype schematic placeholder for Smart Forest Fire Early Detection and Alert System pending uploaded prototype photograph',
    architectureSteps: [
      {
        stage: 'Environmental Sensing',
        detail: 'Sensors continuously monitor surrounding environmental conditions (exact sensor models pending confirmation).',
      },
      {
        stage: 'Microcontroller Processing',
        detail: 'Microcontroller reads and evaluates incoming sensor signals to detect potential fire conditions.',
      },
      {
        stage: 'Alert Mechanism Activation',
        detail: 'When potentially dangerous conditions are detected, the hardware alert mechanism activates immediately.',
      },
      {
        stage: 'IoT Notification Concept',
        detail: 'Supports alerting users for early awareness (confirmed communication protocol pending documentation).',
      },
    ],
    repoNote: 'Actual hardware prototype photograph and confirmed component bill of materials pending upload.',
    detailsPage: {
      overview:
        'The Smart Forest Fire Early Detection and Alert System is an IoT-based hardware project designed to identify potential forest fire conditions at an early stage and provide alerts. The system monitors environmental conditions using sensors and uses a microcontroller to process sensor readings, activating an alert mechanism when potentially dangerous conditions are detected.',
      problemStatement:
        'Forest fires can spread rapidly before manual observation or reporting takes place, leading to severe ecological loss and property damage. Without continuous environmental monitoring and early warning mechanisms, potentially dangerous conditions may go unnoticed until intervention becomes difficult.',
      proposedSolution:
        'A sensor-based embedded hardware prototype that continuously monitors environmental parameters, processes readings on a microcontroller, and triggers a hardware alert mechanism and IoT-based notification concept when potentially hazardous conditions are detected.',
      objectives: [
        'Detect potential forest fire conditions early.',
        'Monitor environmental conditions using sensors.',
        'Provide immediate warning through an alert mechanism.',
        'Help reduce forest fire damage through early detection.',
        'Support continuous environmental monitoring.',
      ],
      hardwareComponents: [
        {
          component: 'Microcontroller Unit',
          specification: '[Placeholder: Specific microcontroller board model pending confirmation]',
        },
        {
          component: 'Environmental Sensors',
          specification: '[Placeholder: Confirmed fire / environmental sensor models and interfaces pending]',
        },
        {
          component: 'Hardware Alert Module',
          specification: '[Placeholder: Confirmed audible / visual alert component details pending]',
        },
        {
          component: 'IoT Connectivity Module',
          specification: '[Placeholder: Communication module and protocol pending confirmation]',
        },
        {
          component: 'Power Supply & Wiring',
          specification: '[Placeholder: Power source specifications and enclosure details pending]',
        },
      ],
      workingPrinciple: [
        'Environmental sensors continuously sample local ambient conditions.',
        'The microcontroller reads sensor outputs through its hardware interfaces.',
        'Firmware evaluates the readings against safety condition checks (exact threshold values pending confirmed sensor calibration).',
        'When potentially dangerous conditions are detected, the microcontroller triggers the hardware-based alert mechanism and IoT alert concept to notify users early.',
      ],
      expectedOutcome: [
        'Early-stage detection of potential forest fire conditions.',
        'Immediate hardware-level warning through an active alert mechanism.',
        'Continuous environmental monitoring support.',
        'Reduced potential damage through timely notification and response.',
      ],
      futureEnhancements: [
        '[Placeholder: Add confirmed wireless communication protocol and remote dashboard integration details once finalized]',
        '[Placeholder: Document exact calibrated sensor thresholds and field power-optimization tests]',
        '[Placeholder: Attach verified hardware schematic, circuit diagram, and prototype field test results]',
      ],
    },
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'infosys-springboard',
    title: 'Infosys Springboard Certification',
    issuer: 'Infosys Springboard',
    category: 'Technical Certification',
    details: 'Completed structured technical learning and certification through the Infosys Springboard platform.',
  },
  {
    id: 'sunbird-ed',
    title: 'Sunbird ED Datastack Foundation Certification',
    issuer: 'Sunbird ED',
    category: 'Foundation Certification',
    details: 'Awarded foundational certification covering Datastack concepts and digital infrastructure fundamentals.',
  },
  {
    id: 'litz-tech-intern',
    title: 'Internship Certificate – Litz Tech',
    issuer: 'Litz Tech',
    category: 'Internship Credential',
    details:
      'Completed Embedded Systems & IoT internship (5 June 2026 – 22 June 2026) and recognized for excellent attendance, punctuality, and professionalism.',
  },
  {
    id: 'hackathon-participation',
    title: 'Participation Certificates – 2 Hackathons',
    issuer: 'SNS Innovation Hub & KPR Institute of Engineering and Technology',
    category: 'Competition Credentials',
    details:
      'Verified participant certificates from NEXORA – 24 Hours Hackathon and Hack the Horizon 2.0 – 24 Hour Hackathon.',
  },
];

export const HACKATHONS_DATA: HackathonItem[] = [
  {
    id: 'nexora-2026',
    name: 'NEXORA – 24 Hours Hackathon',
    organizer: 'HackHere at SNS Innovation Hub, Coimbatore',
    dates: '22–23 August 2026',
    role: 'Participant',
    format: '24-Hour On-Site Hackathon',
  },
  {
    id: 'hack-the-horizon-2',
    name: 'Hack the Horizon 2.0 – 24 Hour Hackathon',
    organizer: 'Department of CSE (AI & ML), with IEEE CIS, KPR Institute of Engineering and Technology',
    dates: '24–25 September 2026',
    role: 'Participant',
    format: '24-Hour Technical Hackathon',
  },
];
