export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Journey', id: 'journey' },
  { label: 'Contact', id: 'contact' },
] as const;

export interface Project {
  index: string;
  name: string;
  description: string;
  status: string;
  tags: string[];
  link: string | null;
}

export const PROJECTS: Project[] = [
  {
    index: '01',
    name: 'STATIC APEX',
    description:
      'An ambitious personal AI assistant project focused on private, locally controlled intelligence, adaptive assistance and a futuristic user experience.',
    status: 'In Development / Concept',
    tags: ['AI', 'Local-first', 'Product design'],
    link: null,
  },
  {
    index: '02',
    name: 'SAMARTH TIWARI',
    description:
      'Building a personal brand around AI, entrepreneurship, technology and the journey of creating products.',
    status: 'Ongoing',
    tags: ['Content', 'Personal brand', 'Journey'],
    link: null,
  },
  {
    index: '03',
    name: 'EXPERIMENTS & IDEAS',
    description:
      'Exploring new technologies, experimenting with AI tools and developing ideas that could become future products.',
    status: 'Ongoing',
    tags: ['Experiments', 'AI tools', 'Ideation'],
    link: null,
  },
];

export interface FocusArea {
  title: string;
  description: string;
  glyph: string;
}

export const FOCUS_AREAS: FocusArea[] = [
  { title: 'Artificial Intelligence', description: 'Understanding how intelligence gets built, and where it can be applied.', glyph: '01' },
  { title: 'Entrepreneurship', description: 'Turning ambition into direction, and direction into execution.', glyph: '02' },
  { title: 'Startup Building', description: 'Studying how products, teams and ideas come together from zero.', glyph: '03' },
  { title: 'Software & Technology', description: 'The raw material of everything I want to create.', glyph: '04' },
  { title: 'Creative Experiments', description: 'Play, prototypes and curious side quests with new tools.', glyph: '05' },
  { title: 'Digital Products', description: 'Designing experiences people actually want to use.', glyph: '06' },
];

export interface JourneyStep {
  phase: string;
  title: string;
  description: string;
  future?: boolean;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    phase: 'The start',
    title: 'Exploring technology',
    description: 'Falling down the rabbit hole — understanding how software and the systems behind it actually work.',
  },
  {
    phase: 'The shift',
    title: 'Learning to build with AI',
    description: 'Moving from consuming AI to creating with it — tools, workflows and experiments.',
  },
  {
    phase: 'The practice',
    title: 'Experimenting with startup ideas',
    description: 'Testing concepts, stress-testing assumptions and learning what makes ideas real.',
  },
  {
    phase: 'The mission',
    title: 'Developing STATIC APEX',
    description: 'A personal AI assistant designed around privacy and local intelligence, now in development.',
  },
  {
    phase: 'The voice',
    title: 'Building a personal brand',
    description: 'Documenting the journey openly — the wins, the lessons and the works-in-progress.',
  },
  {
    phase: 'Ahead',
    title: 'The future milestones',
    description: 'Launching products, growing into a founder, and building things that matter.',
    future: true,
  },
];

export const PRINCIPLES = [
  'Stay curious.',
  'Build instead of just consuming.',
  'Learn through experimentation.',
  'Focus on solving real problems.',
  'Think long term.',
];

// Replace the email with the confirmed inbox before public launch.
// Add the remaining profiles by uncommenting and filling in their URLs.
export const CONTACT = {
  email: 'hello@samarthtiwari.com',
  links: [
    // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
    { label: 'YouTube', href: 'https://www.youtube.com/@itssamarthtiwari' },
    // { label: 'GitHub', href: 'https://github.com/your-handle' },
  ],
};
