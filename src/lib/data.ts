export interface FocusArea {
  title: string;
  description: string;
  glyph: string;
}

export interface Project {
  name: string;
  status: string;
  description: string;
  tags: string[];
  link?: string;
}

export interface NavigationLink {
  id: string;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface JourneyStep {
  phase: string;
  title: string;
  description: string;
  future?: boolean;
}

export const NAV_LINKS: NavigationLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'focus', label: 'Focus' },
  { id: 'journey', label: 'Journey' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'contact', label: 'Contact' },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    title: 'Artificial Intelligence',
    description: 'Understanding intelligent systems and the ways they can support people.',
    glyph: 'AI',
  },
  {
    title: 'Technology',
    description: 'Exploring the tools and ideas shaping the digital world.',
    glyph: '01',
  },
  {
    title: 'Creative Thinking',
    description: 'Connecting ideas and approaching questions from fresh perspectives.',
    glyph: '02',
  },
  {
    title: 'Entrepreneurship',
    description: 'Learning how useful ideas grow into meaningful products and experiences.',
    glyph: '03',
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'Personal portfolio',
    status: 'Ongoing',
    description: 'A personal website bringing together my interests, selected work and learning journey.',
    tags: ['React', 'TypeScript', 'Web design'],
    link: 'https://samarthtiwari.com',
  },
  {
    name: 'ST visual identity',
    status: 'Created',
    description: 'A simple ST monogram and visual direction for my personal online presence.',
    tags: ['Visual identity', 'SVG', 'Branding'],
    link: '/icon.svg',
  },
  {
    name: 'Static Apex',
    status: 'Concept',
    description: 'An early AI-inspired concept with an evolving visual identity and direction.',
    tags: ['Concept', 'AI exploration', 'Design'],
    link: '/static-apex',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    phase: 'Current',
    title: 'Learning the fundamentals',
    description: 'Building understanding through curiosity, questions and consistent independent learning.',
  },
  {
    phase: 'In progress',
    title: 'Making personal projects',
    description: 'Using the portfolio and Static Apex concept to practise shaping ideas into digital experiences.',
  },
  {
    phase: 'Ongoing',
    title: 'Sharing and reflecting',
    description: 'Developing a habit of documenting ideas, reviewing progress and learning from each iteration.',
  },
  {
    phase: 'Future',
    title: 'Keep building with purpose',
    description: 'Continue exploring technology and turn more thoughtful ideas into useful projects.',
    future: true,
  },
];

export const PRINCIPLES = [
  'Stay curious',
  'Learn by doing',
  'Think clearly',
  'Build thoughtfully',
  'Keep improving',
];

export const CONTACT = {
  email: 'getsamarthtiwari@gmail.com',
  links: [
    { label: 'YouTube', href: 'https://www.youtube.com/@itssamarthtiwari' },
    { label: 'GitHub', href: 'https://github.com/itssamarthtiwari-dot/Portfolio' },
  ] satisfies SocialLink[],
};
