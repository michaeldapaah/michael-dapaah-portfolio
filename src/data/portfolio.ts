import type { LucideIcon } from 'lucide-react';
import {
  Server,
  Code2,
  Layers,
  Cpu,
  Lightbulb,
  Users,
  type LucideIcon as LucideIconType,
} from 'lucide-react';

export type Status =
  | 'In Development'
  | 'Prototype / Development'
  | 'Product Design / Completed Design Work'
  | 'Built / Evolving'
  | 'Built'
  | 'Web Application';

export interface CapabilityGroup {
  id: string;
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'it-management',
    title: 'IT & Technology Management',
    icon: Server,
    skills: [
      'IT Management',
      'IT Operations',
      'IT Infrastructure',
      'Systems Administration',
      'Technology Planning',
      'Process Improvement',
      'Stakeholder Support',
      'Troubleshooting',
      'Technical Documentation',
    ],
  },
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    icon: Code2,
    skills: [
      'Python',
      'JavaScript',
      'React.js',
      'Django',
      'Flask',
      'HTML5',
      'CSS3',
      'REST APIs',
      'Database Development',
      'Database Design',
      'SQL',
      'API Integration',
      'Data Management',
    ],
  },
  {
    id: 'product-ux',
    title: 'Product & UX',
    icon: Layers,
    skills: [
      'Product Development',
      'User-Centered Design',
      'UI/UX Design',
      'Figma',
      'Wireframing',
      'Prototyping',
      'Responsive Design',
      'Design Systems',
    ],
  },
  {
    id: 'leadership-business',
    title: 'Leadership & Business',
    icon: Users,
    skills: [
      'Problem Solving',
      'Client Communication',
      'Business Process Support',
      'Technical Project Coordination',
      'Cross-functional Collaboration',
      'Systems Thinking',
    ],
  },
];

export interface ValueCard {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

import { Network, Rocket, Lightbulb as Idea, Sparkles } from 'lucide-react';

export const valueCards: ValueCard[] = [
  {
    id: 'tech-leadership',
    title: 'Technology Leadership',
    description: 'Managing technology, systems, workflows, and operational challenges.',
    icon: Network,
  },
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    description: 'Building web, desktop, database-driven, and full-stack applications.',
    icon: Code2,
  },
  {
    id: 'product-development',
    title: 'Product Development',
    description: 'Turning ideas and real-world problems into practical digital products.',
    icon: Rocket,
  },
  {
    id: 'ux-ai',
    title: 'UX & AI',
    description: 'Combining user-centered design with AI and emerging technologies.',
    icon: Sparkles,
  },
];

export interface ProjectCaseStudySection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  role: string;
  status: Status;
  summary: string;
  description: string;
  technologies: string[];
  featured?: boolean;
  size: 'large' | 'medium' | 'small';
  accent: string;
  sections: ProjectCaseStudySection[];
  links?: { label: string; url: string }[];
  galleryLabels?: { label: string; image: string }[];
  mainImage?: string;
}

export const projects: Project[] = [
  {
    id: 'afradixlink',
    title: 'AfradixLink',
    category: 'Product Development · Full Stack · AI',
    role: 'Founder | Product Builder | Full Stack Developer',
    status: 'In Development',
    summary:
      'A digital platform designed to connect African talent with global opportunities through technology.',
    description:
      'AfradixLink is a digital platform designed to connect African talent with global opportunities through technology. The product is being built as a technology-driven ecosystem that brings together professionals, opportunities, and communities across markets.',
    technologies: ['React', 'JavaScript', 'WeWeb', 'Airtable', 'AI concepts'],
    featured: true,
    size: 'large',
    accent: 'from-accent-500/20 to-accent-700/5',
    mainImage: '/projects/landingpage.png',
galleryLabels: [
  {
    label: 'AfradixLink — Landing Page',
    image: '/projects/landingpage.png',
  },
  {
    label: 'AfradixLink — Talent Profile',
    image: '/projects/talentProfile.png',
  },
  {
    label: 'AfradixLink — Opportunity Discovery',
    image: '/projects/opportunitiespage.png',
  },
  {
    label: 'AfradixLink — AI Matching Concept',
    image: '/projects/AImatching.png',
  },
],
    sections: [
      {
        heading: 'The Problem',
        body: 'African professionals and organizations can face challenges discovering relevant opportunities, talent, and meaningful professional connections across markets.',
      },
      {
        heading: 'The Vision',
        body: 'Create a technology-driven ecosystem connecting African talent, opportunities, and professional communities.',
      },
      {
        heading: 'Product Direction',
        body: 'The platform explores several connected capabilities. These are part of the product direction, not completed functionality.',
        bullets: [
          'Professional profiles',
          'Talent discovery',
          'Opportunity discovery',
          'AI-powered matching',
          'Diaspora networking',
          'Community',
          'Global opportunities',
        ],
      },
      {
        heading: 'My Role',
        body: 'Product development, full-stack development, product thinking, and UX/product direction.',
        bullets: [
          'Product development',
          'Full-stack development',
          'Product thinking',
          'UX/product direction',
        ],
      },
      {
        heading: 'Technology & Tools',
        body: 'Technologies associated with the project. Some are part of the current implementation; AI concepts are being explored rather than deployed in production.',
        bullets: ['React', 'JavaScript', 'WeWeb', 'Airtable', 'AI concepts'],
      },
      {
        heading: 'Current Status',
        body: 'In Development. Planned functionality is clearly separated from completed work as the product continues to take shape.',
      },
    ],
  },
  {
    id: 'vca-buddy',
    title: 'VCA Buddy',
    category: 'AI · NLP · Customer Support',
    role: 'AI Product Developer',
    status: 'Prototype / Development',
    summary:
      'An AI-powered customer support solution exploring intelligent conversational experiences and multilingual customer interactions.',
    description:
      'VCA Buddy is an AI-powered customer support solution exploring intelligent conversational experiences and multilingual customer interactions. The project investigates how natural language processing can support locally relevant communication.',
    technologies: ['Python', 'NLP', 'Transformers', 'Conversational AI'],
    featured: true,
    size: 'medium',
    accent: 'from-accent-500/20 to-signal-500/5',
mainImage: '/projects/vca1.png',

galleryLabels: [
  {
    label: 'VCA Buddy — Conversational Interface Concept',
    image: '/projects/vca1.png',
  },
  {
    label: 'VCA Buddy — Multilingual Interaction Concept',
    image: '/projects/vca2.png',
  },
  {
    label: 'VCA Buddy — Voice Interaction Concept',
    image: '/projects/vca3.png',
  },
],
    sections: [
      {
        heading: 'The Problem',
        body: 'Customer support can involve repetitive interactions and communication challenges, particularly when customers use different languages or local expressions.',
      },
      {
        heading: 'Solution Direction',
        body: 'An AI-powered customer support experience focused on conversational interactions and locally relevant communication.',
      },
      {
        heading: 'Areas Explored',
        body: '',
        bullets: [
          'Artificial Intelligence',
          'Natural Language Processing',
          'Conversational AI',
          'Multilingual experiences',
          'Audio/voice interaction',
          'Customer support automation',
        ],
      },
      {
        heading: 'Technology & Concepts',
        body: '',
        bullets: ['Python', 'NLP', 'Transformers', 'Conversational AI'],
      },
      {
        heading: 'Current Status',
        body: 'Prototype / Development. The project is an exploration and has not been deployed to production.',
      },
    ],
  },
  {
    id: 'forgekin',
    title: 'ForgeKin',
    category: 'UI/UX Design · Product Design',
    role: 'UI/UX Designer',
    status: 'Product Design / Completed Design Work',
    summary:
      'Designed the end-to-end user experience for ForgeKin, a workforce management and staffing platform connecting skilled and unskilled workers with employers.',
    description:
      'ForgeKin is a workforce management and staffing platform connecting skilled and unskilled workers with employers. The project was previously called SkillHive and underwent a rebrand to ForgeKin. The design covered the full end-to-end user experience.',
    technologies: ['Figma', 'Components', 'Variants', 'Prototyping', 'Responsive Design', 'Design Systems'],
    featured: true,
    size: 'medium',
    accent: 'from-signal-500/15 to-accent-500/5',
mainImage: '/projects/forgekinLanding.png',

galleryLabels: [
  {
    label: 'ForgeKin — Landing Page',
    image: '/projects/forgekinLanding.png',
  },
  {
    label: 'ForgeKin — Registration',
    image: '/projects/forgekinregistration.png',
  },
  {
    label: 'ForgeKin — Authentication',
    image: '/projects/forgekinauthentication.png',
  },
  {
    label: 'ForgeKin — Freelancer Profile',
    image: '/projects/forgekinregistration.png',
  },
  {
    label: 'ForgeKin — Employer Dashboard',
    image: '/projects/jobpostings.png',
  },
  {
    label: 'ForgeKin — Job Listings',
    image: '/projects/jobpostings.png',
  },
  {
    label: 'ForgeKin — Job Posting',
    image: '/projects/jobpostings.png',
  },
  {
    label: 'ForgeKin — KYC Form',
    image: '/projects/forgekinKYC.png',
  },
  {
    label: 'ForgeKin — Responsive Layout',
    image: '/projects/forgekinresponsive.png',
  },
  {
    label: 'ForgeKin — Figma Prototype',
    image: '/projects/forgekinprototype.png',
  },
  {
    label: 'ForgeKin — Design System Components',
    image: '/projects/forgekindesignsystemcomponents.png',
  },
  {
    label: 'ForgeKin — Brand Identity',
    image: '/projects/forgekinbrandid.png',
  },
],
    sections: [
      {
        heading: 'The Problem',
        body: 'A workforce platform connecting skilled and unskilled workers with employers needed a complete user experience that worked for users with different levels of technical familiarity.',
      },
      {
        heading: 'Problems Solved',
        body: '',
        bullets: [
          'Simplified complex onboarding',
          'Reduced user friction',
          'Designed for users with different levels of technical experience',
          'Improved navigation between freelancers and employers',
          'Created responsive layouts',
          'Standardized visual design',
          'Improved user flow consistency',
        ],
      },
      {
        heading: 'Brand Work',
        body: 'Brand identity and corporate materials designed alongside the product experience.',
        bullets: [
          'ForgeKin logo',
          'Brand identity',
          'Letterheads',
          'Flyers',
          'KYC forms',
          'Other corporate materials',
        ],
      },
      {
        heading: 'Tools',
        body: '',
        bullets: ['Figma', 'Components', 'Variants', 'Prototyping', 'Responsive Design', 'Design Systems'],
      },
      {
        heading: 'Current Status',
        body: 'Product Design / Completed Design Work.',
      },
    ],
  },
  {
    id: 'mike-africa',
    title: 'Mike&Africa',
    category: 'Digital Media · Web Development',
    role: 'Founder | Developer',
    status: 'Built / Evolving',
    summary:
      'A digital media platform focused on highlighting African talent, innovation, stories, and opportunities.',
    description:
      'Mike&Africa is a digital media platform focused on highlighting African talent, innovation, stories, and opportunities.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    size: 'small',
    accent: 'from-accent-500/15 to-accent-700/5',
mainImage: '/projects/mike&africalanding.png',

galleryLabels: [
  {
    label: 'Mike&Africa — Website',
    image: '/projects/M&Aarticleview1.png',
  },
  {
    label: 'Mike&Africa — Article View',
    image: '/projects/m&Aarticleview2.png',
  },
],
    sections: [
      {
        heading: 'Overview',
        body: 'A digital media platform focused on highlighting African talent, innovation, stories, and opportunities.',
      },
      {
        heading: 'Technology',
        body: '',
        bullets: ['HTML', 'CSS', 'JavaScript'],
      },
      {
        heading: 'Current Status',
        body: 'Built / Evolving. The platform is live and continues to be developed.',
      },
    ],
  },
  {
    id: 'fashionmart',
    title: 'FashionMart',
    category: 'Web Development',
    role: 'Developer',
    status: 'Web Application',
    summary: 'FashionMart — Web Application. Additional details to be added.',
    description:
      'FashionMart is a web application project. Detailed information can be added in the editable area below.',
    technologies: ['JavaScript', 'HTML5', 'CSS3'],
    size: 'small',
    accent: 'from-signal-500/10 to-accent-500/5',
    mainImage: '/projects/fashionmart.png',
    
    galleryLabels: [
      {
        label: 'FashionMart — Application Screenshot',
        image: '/projects/fashionmart.png',
      },
    ],
    sections: [
      {
        heading: 'Overview',
        body: 'FashionMart — Web Application. Editable area available for description, technologies, features, GitHub link, and live demo.',
      },
      {
        heading: 'Editable Fields',
        body: '',
        bullets: ['Description', 'Technologies', 'Features', 'GitHub', 'Live Demo'],
      },
    ],
  },
  {
    id: 'retail-sales',
    title: 'Retail Sales Management System',
    category: 'Business Automation · Software Development · Database',
    role: 'Developer',
    status: 'Built',
    summary:
      'A technology solution created for a family retail business to improve sales management and digital record keeping.',
    description:
      'A technology solution created for a family retail business to improve sales management and digital record keeping. The project demonstrates the full arc from identifying a real business problem to building technology that improves the workflow.',
    technologies: ['Google Sheets', 'Sales Management Application'],
    size: 'small',
    accent: 'from-accent-500/15 to-signal-500/5',
mainImage: '/projects/retail-sales-dashboard.png',

galleryLabels: [
  {
    label: 'Retail Sales Application — Dashboard',
    image: '/projects/retail-sales-dashboard.png',
  },
  {
    label: 'Retail Sales Application — Records View',
    image: '/projects/retail-sales-records.png',
  },
],
    sections: [
      {
        heading: 'The Problem',
        body: 'The business relied on manual processes for managing business and sales records.',
      },
      {
        heading: 'The Solution',
        body: 'Built a structured, accessible system for managing sales information.',
        bullets: [
          'A structured Google Sheets-based database',
          'A customized sales management application',
        ],
      },
      {
        heading: 'Impact',
        body: 'The solution improved day-to-day operations in several qualitative ways.',
        bullets: [
          'Improved organization of sales information',
          'Improved accessibility of business records',
          'Reduced reliance on manual record keeping',
          'Supported more structured sales management',
        ],
      },
      {
        heading: 'Why It Matters',
        body: 'This project demonstrates the full arc: identified a real business problem, designed a solution, built the technology, and improved the workflow.',
      },
    ],
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string[];
  ongoing?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    id: 'concentrix',
    role: 'Customer Service Associate',
    company: 'Concentrix',
    period: 'March 2023 – July 2024',
    location: 'Dzorwulu, Accra',
    summary: [
      'Assisted customers with inquiries, account concerns, and service issues.',
      'Investigated issues and identified appropriate solutions.',
      'Escalated complex cases according to established procedures.',
      'Maintained accurate customer records and interaction documentation.',
      'Developed strong communication, problem-solving, and relationship-management skills.',
    ],
  },
  {
    id: 'stark-energy',
    role: 'IT Specialist | UAV Pilot',
    company: 'Stark Energy Limited — Ghana',
    period: 'March 2023 – July 2024',
    location: 'Dzorwulu, Accra',
    summary: [
      'Provided hands-on technical support for workplace IT equipment.',
      'Supported Microsoft workplace technology implementation with an external IT specialist.',
      'Supported day-to-day IT operations and technology troubleshooting.',
      'Conducted UAV operations for inspection, mapping, data capture, and technical field activities.',
      'Supported technical documentation, operational procedures, and compliance-related activities.',
      'Supported risk assessment, Permit to Work (PTW), and Management of Change (MOC) processes.',
    ],
  },
  {
    id: 'soko-aerial',
    role: 'Drone Pilot & Desktop Application Developer',
    company: 'Soko Aerial Signal Training School',
    period: 'January 2023 – June 2023',
    location: 'Burma Camp, Accra',
    summary: [
      'Operated UAV systems for training, surveillance, aerial data collection, and technical demonstrations.',
      'Assisted with UAV setup, pre-flight checks, calibration, troubleshooting, and basic maintenance.',
      'Participated in aerial data collection and information review.',
      'Developed and supported desktop applications for operational and training use.',
      'Assisted with application testing and troubleshooting.',
      'Prepared technical documentation and reports.',
      'Supported instructors and technical staff during training and operational activities.',
    ],
  },
  {
    id: 'huawei',
    role: 'Back Office Engineer — MDNS / Data Network Systems',
    company: 'Huawei Technologies Ghana',
    period: 'August 2020 – November 2021',
    location: 'Osu, Cantonments',
    summary: [
      'Supported back-office operations for managed data network systems.',
      'Monitored network systems and operational activities.',
      'Supported troubleshooting and escalation of network issues.',
      'Performed operational checks and maintenance activities.',
      'Maintained technical records, incident logs, reports, and documentation.',
      'Collaborated with engineers and technical teams on network operations.',
    ],
  },
  {
    id: 'dapmat',
    role: 'Sales & Customer Service Assistant | Technology Support',
    company: 'DapMat Ventures — Family Retail Business',
    period: 'June 2014 – Present',
    location: 'Lashibi, Community 17, Tema',
    ongoing: true,
    summary: [
      'Supported customer service and retail operations.',
      'Built relationships with repeat customers.',
      'Managed customer concerns and complaints.',
      'Designed a Google Sheets-based database for business records.',
      'Developed a sales management application.',
      'Applied technology to improve business processes and digital record management.',
    ],
  },
];

export interface CareerTimelineItem {
  year: string;
  label: string;
}

export const careerTimeline: CareerTimelineItem[] = [
  { year: '2014', label: 'Family Retail Business' },
  { year: '2017', label: 'HND Computer Science begins' },
  { year: '2019', label: 'Global Code IoT / Programming Training' },
  { year: '2020', label: 'Huawei — Back Office Engineer' },
  { year: '2021', label: 'BTech Computer Science begins' },
  { year: '2022', label: 'Drone / Technical / Professional Training' },
  { year: '2023', label: 'Soko Aerial · Stark Energy · Concentrix' },
  { year: '2023', label: 'BTech Computer Science completed' },
  { year: 'Current', label: 'Full-Stack Software Engineering · AI · Product Development · Technology Leadership' },
];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  highlight?: string;
}

export const education: EducationItem[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology — Computer Science',
    institution: 'Koforidua Technical University',
    period: 'October 2021 – June 2023',
    highlight: 'First Class',
  },
  {
    id: 'hnd',
    degree: 'Higher National Diploma — Computer Science',
    institution: 'Koforidua Technical University',
    period: 'September 2017 – August 2020',
  },
  {
    id: 'wassce',
    degree: 'WASSCE',
    institution: 'Ada Senior High School',
    period: 'September 2014 – July 2017',
  },
];

export interface CertificationGroup {
  id: string;
  title: string;
  items: string[];
}

export const certificationGroups: CertificationGroup[] = [
  {
    id: 'tech-software',
    title: 'Technology & Software',
    items: [
      'Front-End Engineering Course — ALX',
      'AI Career Essentials (AICE) — ALX',
      'Professional Foundations — ALX',
      'IoT & Embedded Technology — Global Code Summer Programme 2019',
      'Vodafone National Coding Programme (Startup Edition) — Vodafone Ghana Foundation',
      'Computer Hardware & Networking Workshop — IT-Fulfilled Solutions',
    ],
  },
  {
    id: 'engineering-systems',
    title: 'Engineering & Technical Systems',
    items: [
      'Drone Piloting & Control System Training / Internship Certificate — Soko Aerial & Signal Training School',
      'CCTV Installation, Programming & Networking — ORZBEK Consults Limited',
      'AutoCAD training — ORZBEK Consults Limited',
    ],
  },
  {
    id: 'design',
    title: 'Design',
    items: ['Adobe Photoshop Essentials — Udemy'],
  },
  {
    id: 'leadership',
    title: 'Leadership & Professional Development',
    items: [
      'Impact Youth Leadership Summit — AFRIWIC International Organization',
      'Strengthening Capacity of Youth Parliament as Catalysts of Political Empowerment — Parliament of Ghana',
    ],
  },
  {
    id: 'additional',
    title: 'Additional Training',
    items: [
      'Virtual Industrial Attachment Programme in Computer Science — Koforidua Technical University',
      'Graphic Design',
      'Satellite Installation',
      'Cybersecurity',
      'Camera Installation',
      'Hardware Repairs',
      'Photoshop',
    ],
  },
];

export interface Language {
  name: string;
  proficiency?: string;
}

export const languages: Language[] = [
  { name: 'English', proficiency: 'Fluent' },
  { name: 'Twi' },
  { name: 'Ga' },
  { name: 'Krobo' },
];

export interface TechStackItem {
  name: string;
}

export const primaryTechStack: string[] = [
  'React.js',
  'JavaScript',
  'Python',
  'Django',
  'Flask',
  'HTML5',
  'CSS3',
  'SQL',
  'REST APIs',
  'Git/GitHub',
  'Figma',
];

export const additionalTechAreas: string[] = [
  'AI/NLP',
  'IoT',
  'Linux',
  'Raspberry Pi',
  'Networking',
  'Database Development',
  'UAV Technology',
];

export const brandPillars = [
  {
    id: 'lead',
    label: 'I LEAD',
    title: 'I Lead',
    text: 'I understand technology operations, systems, and business needs.',
    icon: Lightbulb as LucideIconType,
  },
  {
    id: 'build',
    label: 'I BUILD',
    title: 'I Build',
    text: 'I develop software and digital solutions.',
    icon: Code2 as LucideIconType,
  },
  {
    id: 'design',
    label: 'I DESIGN',
    title: 'I Design',
    text: 'I understand users, interfaces, and product experiences.',
    icon: Layers as LucideIconType,
  },
  {
    id: 'innovate',
    label: 'I INNOVATE',
    title: 'I Innovate',
    text: 'I explore AI, emerging technology, and new product ideas.',
    icon: Cpu as LucideIconType,
  },
];

export const socialLinks = {
  email: 'mailto:michaeldapaah0@gmail.com',
  github: 'https://github.com/michaeldapaah',
  linkedin: 'https://www.linkedin.com/in/michaeldapaah',
  phone: '+233595169020',
  githubUsername: 'michaeldapaah',
};

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const careerDirectionAreas = [
  'Full-Stack Software Engineering',
  'Product Engineering',
  'AI-Powered Applications',
  'Technology Leadership',
  'Digital Transformation',
  'UX/Product Design',
];

export const howIBuildSteps = [
  {
    id: '01',
    title: 'Understand',
    text: 'Understand the problem, users, business requirements, technical constraints, and desired outcome.',
  },
  {
    id: '02',
    title: 'Design',
    text: 'Map user journeys, explore solutions, and design practical product experiences.',
  },
  {
    id: '03',
    title: 'Build',
    text: 'Develop functional software using appropriate technologies and engineering practices.',
  },
  {
    id: '04',
    title: 'Improve',
    text: 'Test, learn, iterate, troubleshoot, and continuously improve the solution.',
  },
];

export const howIBuildFlow = ['Problem', 'Insight', 'Design', 'Code', 'Product', 'Improvement'];

export const careerEvolution = [
  'Computer Science',
  'Enterprise Technology',
  'Software & UAV Technology',
  'IT Operations',
  'Product Development',
  'Technology Leadership',
];

// Suppress unused import warnings for icons re-exported as types
void Idea;
