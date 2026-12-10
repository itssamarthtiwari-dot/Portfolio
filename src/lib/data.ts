export const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: "What I'm up to", id: 'currently' },
  { label: 'Interests', id: 'interests' },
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

// No public project list is displayed on the personal site.
export const PROJECTS: Project[] = [];

export interface FocusArea {
  title: string;
  description: string;
  glyph: string;
}

export const FOCUS_AREAS: FocusArea[] = [
  { title: 'Artificial Intelligence', description: 'Exploring intelligent systems and how they can be useful in everyday life.', glyph: '01' },
  { title: 'Software & Technology', description: 'Understanding the tools, ideas and systems shaping the digital world.', glyph: '02' },
  { title: 'Creative Exploration', description: 'Learning through curiosity, experimentation and fresh perspectives.', glyph: '03' },
  { title: 'Entrepreneurship', description: 'Learning how ideas, people and useful products come together.', glyph: '04' },
  { title: 'Digital Experiences', description: 'Appreciating thoughtful design and simple, useful experiences.', glyph: '05' },
  { title: 'Problem Solving', description: 'Breaking down questions and finding practical ways to approach them.', glyph: '06' },
];

export interface JourneyStep {
  phase: string;
  title: string;
  description: string;
  future?: boolean;
}

// The personal site does not publish a roadmap or future plans.
export const JOURNEY_STEPS: JourneyStep[] = [];

export const PRINCIPLES = [
  'Stay curious.',
  'Keep learning.',
  'Ask better questions.',
  'Explore ideas with an open mind.',
  'Make room for creativity.',
];

export const CONTACT = {
  email: 'getsamarthtiwari@gmail.com',
  links: [
    { label: 'YouTube', href: 'https://www.youtube.com/@itssamarthtiwari' },
  ],
};
