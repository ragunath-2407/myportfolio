import type { ProjectItem, SkillItem } from '../data/portfolioData';

export type PageId =
  | 'home'
  | 'about'
  | 'education'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'project-detail'
  | 'certifications'
  | 'achievements'
  | 'contact'
  | 'not-found';

export interface NavRoute {
  id: Exclude<PageId, 'not-found' | 'project-detail'>;
  label: string;
  path: string;
}

export const NAV_ROUTES: NavRoute[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'education', label: 'Education', path: '/education' },
  { id: 'skills', label: 'Skills', path: '/skills' },
  { id: 'experience', label: 'Experience', path: '/experience' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'certifications', label: 'Certifications', path: '/certifications' },
  { id: 'achievements', label: 'Achievements', path: '/achievements' },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export interface PageMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
}

export const PAGE_METADATA: Record<PageId, PageMeta> = {
  home: {
    title: 'Ragunath M | Electronics & Embedded Systems Portfolio',
    description:
      'Personal engineering portfolio of Ragunath M, ECE student at V.S.B Engineering College, Karur, focused on Embedded Systems, IoT, VLSI, and Hardware Design.',
    keywords: 'Ragunath M, ECE Student, Embedded Systems, IoT Developer, Hardware Design, Portfolio',
    canonicalPath: '/',
  },
  about: {
    title: 'About Me | Ragunath M — ECE & Embedded Systems',
    description:
      'Learn about Ragunath M, an Electronics and Communication Engineering undergraduate passionate about Embedded Systems, VLSI, and Hardware Design.',
    keywords: 'Ragunath M About, V.S.B Engineering College Karur, Electronics Engineer, Career Objectives',
    canonicalPath: '/about',
  },
  education: {
    title: 'Education | Ragunath M — School & V.S.B Engineering College',
    description:
      'Academic timeline for Ragunath M: SSLC (81%) and HSC Computer Science & Mathematics (70%) at Sri Aanoor Vidyalaya Matric Hr Sec School, and B.E. ECE at V.S.B Engineering College, Karur.',
    keywords: 'B.E. ECE, V.S.B Engineering College Karur, Sri Aanoor Vidyalaya Matric Hr Sec School, SSLC, HSC, CGPA, Ragunath M',
    canonicalPath: '/education',
  },
  skills: {
    title: 'Technical Skills | Ragunath M — Embedded C, IoT & VLSI',
    description:
      'Programming languages and technical domains of Ragunath M including Python, Java, C++, C, Embedded C, IoT, VLSI, and Sensor Interfacing.',
    keywords: 'Embedded C, Python, Java, C++, Embedded Systems, IoT, VLSI, Sensor Interfacing',
    canonicalPath: '/skills',
  },
  experience: {
    title: 'Internship Experience | Ragunath M — Litz Tech',
    description:
      'Embedded Systems and IoT internship experience of Ragunath M at Litz Tech, covering microcontroller hardware and sensor interfacing.',
    keywords: 'Litz Tech Intern, Embedded Systems Internship, IoT Intern, Microcontroller Hardware',
    canonicalPath: '/experience',
  },
  projects: {
    title: 'Projects | Ragunath M — IoT & Embedded Hardware',
    description:
      'Explore hardware and IoT projects by Ragunath M: Air Quality Monitoring System, Smart Irrigation System, and Smart Forest Fire Early Detection and Alert System.',
    keywords: 'Air Quality Monitoring System, Smart Irrigation System, Smart Forest Fire Early Detection, ESP32, Arduino, Embedded Systems, IoT Projects',
    canonicalPath: '/projects',
  },
  'project-detail': {
    title: 'Project Details | Ragunath M — Hardware Prototype',
    description:
      'Detailed project overview, hardware architecture, working principle, and objectives from Ragunath M’s engineering portfolio.',
    keywords: 'IoT Hardware Prototype, Embedded Systems, Sensor Interfacing, Ragunath M',
    canonicalPath: '/projects',
  },
  certifications: {
    title: 'Certifications | Ragunath M — Engineering Credentials',
    description:
      'Certifications earned by Ragunath M including Infosys Springboard, Sunbird ED Datastack Foundation, Litz Tech Internship, and Hackathon certificates.',
    keywords: 'Infosys Springboard, Sunbird ED Datastack, Litz Tech Certificate, Hackathon Certificates',
    canonicalPath: '/certifications',
  },
  achievements: {
    title: 'Hackathons & Achievements | Ragunath M',
    description:
      '24-hour hackathon participation and engineering achievements by Ragunath M at NEXORA and Hack the Horizon 2.0.',
    keywords: 'NEXORA Hackathon, Hack the Horizon 2.0, SNS Innovation Hub, KPR IEEE CIS',
    canonicalPath: '/achievements',
  },
  contact: {
    title: 'Contact | Ragunath M — Connect & Collaborate',
    description:
      'Get in touch with Ragunath M via the validated contact form, email, LinkedIn, or GitHub for internships and engineering collaborations.',
    keywords: 'Contact Ragunath M, ragunathmlx@gmail.com, LinkedIn, GitHub, Engineering Portfolio',
    canonicalPath: '/contact',
  },
  'not-found': {
    title: 'Page Not Found (404) | Ragunath M Portfolio',
    description: 'The requested page could not be found on Ragunath M’s engineering portfolio.',
    keywords: '404, Page Not Found, Ragunath M Portfolio',
    canonicalPath: '/404',
  },
};

export function normalizePathname(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0]?.split('#')[0] || '/';
  let cleaned = withoutQuery.trim();
  if (!cleaned.startsWith('/')) {
    cleaned = '/' + cleaned;
  }
  if (cleaned.endsWith('.html')) {
    cleaned = cleaned.slice(0, -5) || '/';
  }
  if (cleaned === '/index') {
    return '/';
  }
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    cleaned = cleaned.slice(0, -1);
  }
  return cleaned.toLowerCase();
}

export function resolveRoute(rawPath: string): { pageId: PageId; projectSlug?: string } {
  const normalized = normalizePathname(rawPath);
  const match = NAV_ROUTES.find((route) => route.path === normalized);
  if (match) {
    return { pageId: match.id };
  }
  if (normalized.startsWith('/projects/')) {
    const slug = normalized.slice('/projects/'.length);
    if (slug && !slug.includes('/')) {
      return { pageId: 'project-detail', projectSlug: slug };
    }
  }
  return { pageId: 'not-found' };
}

export function resolvePageId(rawPath: string): PageId {
  return resolveRoute(rawPath).pageId;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): {
  isValid: boolean;
  errors: ContactFormErrors;
  sanitized: ContactFormInput;
} {
  const sanitized: ContactFormInput = {
    name: input.name.trim(),
    email: input.email.trim(),
    subject: input.subject.trim(),
    message: input.message.trim(),
  };

  const errors: ContactFormErrors = {};

  if (sanitized.name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(sanitized.email)) {
    errors.email = 'Please enter a valid email address (for example, name@domain.com).';
  }

  if (sanitized.subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }

  if (sanitized.message.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function buildMailtoUri(recipientEmail: string, input: ContactFormInput): string {
  const bodyLines = [
    `Name: ${input.name}`,
    `Reply Email: ${input.email}`,
    '',
    input.message,
  ].join('\n');

  const params = new URLSearchParams({
    subject: input.subject,
    body: bodyLines,
  });

  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}

export function filterProjects(
  projects: ProjectItem[],
  category: 'All' | ProjectItem['category'],
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterSkills(
  skills: SkillItem[],
  category: 'All' | SkillItem['category'],
): SkillItem[] {
  if (category === 'All') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}
