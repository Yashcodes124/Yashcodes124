export type StackCategory = 'all' | 'frontend' | 'backend' | 'languages' | 'devops';

export interface TechItem {
  id: string;
  name: string;
  category: Exclude<StackCategory, 'all'>;
  categoryLabel: string;
  role: string;
  usage: string;
  relatedFocusIds: string[];
}

export interface FocusArea {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  stackHighlights: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const PROFILE_META = {
  name: 'Yashwanth',
  githubHandle: 'Yashcodes124',
  roleSummary: 'Full Stack Developer',
  discipline: 'Computer Science Engineering',
  email: 'ayashwanth1124@gmail.com',
  headline: 'Building scalable full-stack web applications with clarity and rigor.',
  lead: 'Computer Science Engineering student focused on React, TypeScript, Node.js, Express, Prisma, and PostgreSQL—pairing modern web engineering with Java data structures and backend architecture.',
  funFact: 'I enjoy turning ideas into real products and believe consistent learning beats talent.',
  availability: 'Actively looking for Software Engineering Internship opportunities where I can contribute, learn, and grow.',
  quote: {
    text: "A lesson without pain is meaningless. That's because no one can gain without sacrificing something. But by enduring that pain and overcoming it, you shall obtain a powerful, unmatched heart.",
    attribution: 'Fullmetal Alchemist: Brotherhood',
  },
} as const;

export const HERO_STATEMENTS: readonly string[] = [
  'Full Stack Developer',
  'React · TypeScript · Node.js',
  'Building Scalable Web Applications',
  'Learning Something New Every Day',
  'Open to Software Engineering Internships',
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'fullstack',
    label: 'Primary Stack',
    copy: 'Currently building full-stack projects using React, TypeScript, Node.js, Express, Prisma, and PostgreSQL with an emphasis on clean API design and type safety.',
  },
  {
    id: 'dsa',
    label: 'Algorithms & Foundations',
    copy: 'Strengthening core problem-solving skills through Data Structures and Algorithms in Java while preparing methodically for Software Engineering interviews.',
  },
  {
    id: 'exploration',
    label: 'Currently Exploring',
    copy: 'Diving deeper into Backend Architecture, Authentication, Docker containerization, Cloud Deployment, and System Design fundamentals.',
  },
  {
    id: 'collaboration',
    label: 'Open Source & Internships',
    copy: 'Open to collaborating on open-source projects and modern web applications, and actively seeking Software Engineering Internship roles.',
  },
] as const;

export const FOCUS_AREAS: readonly FocusArea[] = [
  {
    id: 'production-fullstack',
    number: '01',
    title: 'Production-Ready Full Stack Applications',
    summary: 'Designing end-to-end web products with React, TypeScript, and resilient REST APIs.',
    details: 'Shipping complete web applications from responsive component architectures in React and Next.js down to typed schemas, validation, and production deployments on Vercel and Render.',
    stackHighlights: ['React', 'TypeScript', 'Next.js', 'Vite', 'Vercel'],
  },
  {
    id: 'backend-development',
    number: '02',
    title: 'Backend Architecture & Data Modeling',
    summary: 'Building reliable Node.js and Express services backed by Prisma and relational SQL.',
    details: 'Structuring REST APIs, relational data models in PostgreSQL and MySQL, authentication flows, and containerized services with Docker to understand scalable system design.',
    stackHighlights: ['Node.js', 'Express.js', 'Prisma', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'java-dsa',
    number: '03',
    title: 'Data Structures & Algorithms in Java',
    summary: 'Daily algorithmic practice focused on complexity analysis and clean implementation.',
    details: 'Developing strong algorithmic intuition across trees, graphs, dynamic programming, and core data structures using Java to sharpen engineering rigor.',
    stackHighlights: ['Java'],
  },
  {
    id: 'swe-interviews',
    number: '04',
    title: 'Software Engineering Internship Preparation',
    summary: 'Combining systems thinking, coding fluency, and project craftsmanship for SWE roles.',
    details: 'Preparing across technical problem solving, API and database fundamentals, and clear technical communication to contribute immediately on engineering teams.',
    stackHighlights: ['Java', 'TypeScript', 'PostgreSQL', 'Node.js'],
  },
  {
    id: 'open-source',
    number: '05',
    title: 'Open Source Collaboration',
    summary: 'Contributing to community web tooling and collaborating via clean Git workflows.',
    details: 'Working openly on GitHub with structured pull requests, readable documentation, and maintainable codebases built alongside other developers.',
    stackHighlights: ['Git', 'GitHub', 'TypeScript', 'React'],
  },
];

export const TECH_STACK: readonly TechItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    categoryLabel: 'Frontend',
    role: 'Semantic Markup',
    usage: 'Accessible document structure and semantic foundations for web applications.',
    relatedFocusIds: ['production-fullstack'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages',
    categoryLabel: 'Languages',
    role: 'Core Web Language',
    usage: 'Interactive browser logic, asynchronous workflows, and Node.js scripting.',
    relatedFocusIds: ['production-fullstack', 'backend-development'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'languages',
    categoryLabel: 'Languages',
    role: 'Typed Full-Stack Language',
    usage: 'End-to-end static typing across React interfaces, Express handlers, and Prisma models.',
    relatedFocusIds: ['production-fullstack', 'backend-development', 'open-source'],
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    categoryLabel: 'Frontend',
    role: 'UI Library',
    usage: 'Component-driven interfaces, hooks architecture, and responsive application state.',
    relatedFocusIds: ['production-fullstack', 'open-source'],
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    categoryLabel: 'Frontend',
    role: 'Full-Stack React Framework',
    usage: 'Structured routing, server rendering, and production web application delivery.',
    relatedFocusIds: ['production-fullstack'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    role: 'Server Runtime',
    usage: 'Backend services, API orchestration, and scalable server-side execution.',
    relatedFocusIds: ['backend-development', 'swe-interviews'],
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    role: 'HTTP & REST Framework',
    usage: 'Designing modular REST APIs, middleware chains, and authentication routes.',
    relatedFocusIds: ['backend-development'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    role: 'Relational Database',
    usage: 'Primary relational store for normalized schemas, queries, and persistent app data.',
    relatedFocusIds: ['backend-development', 'swe-interviews'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    role: 'Relational Database',
    usage: 'Structured SQL schema modeling and transactional relational storage.',
    relatedFocusIds: ['backend-development'],
  },
  {
    id: 'prisma',
    name: 'Prisma',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    role: 'Type-Safe ORM',
    usage: 'Schema migrations and type-safe database access paired with PostgreSQL and TypeScript.',
    relatedFocusIds: ['backend-development', 'production-fullstack'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    role: 'Backend Platform',
    usage: 'Hosted Postgres, authentication workflows, and rapid backend provisioning.',
    relatedFocusIds: ['backend-development', 'production-fullstack'],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'languages',
    categoryLabel: 'Languages',
    role: 'Algorithms & OOP',
    usage: 'Primary language for Data Structures, Algorithms, and SWE interview preparation.',
    relatedFocusIds: ['java-dsa', 'swe-interviews'],
  },
  {
    id: 'git',
    name: 'Git',
    category: 'devops',
    categoryLabel: 'DevOps & Cloud',
    role: 'Version Control',
    usage: 'Branching workflows, clean commit history, and collaborative source management.',
    relatedFocusIds: ['open-source', 'production-fullstack'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'devops',
    categoryLabel: 'DevOps & Cloud',
    role: 'Code Hosting & Open Source',
    usage: 'Publishing repositories, collaborating on open source, and tracking issues.',
    relatedFocusIds: ['open-source'],
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'devops',
    categoryLabel: 'DevOps & Cloud',
    role: 'Containerization',
    usage: 'Packaging backend services and databases into reproducible runtime environments.',
    relatedFocusIds: ['backend-development'],
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'frontend',
    categoryLabel: 'Frontend',
    role: 'Frontend Build Tool',
    usage: 'Fast local development and optimized production bundling for React + TypeScript apps.',
    relatedFocusIds: ['production-fullstack'],
  },
  {
    id: 'render',
    name: 'Render',
    category: 'devops',
    categoryLabel: 'DevOps & Cloud',
    role: 'Cloud Hosting',
    usage: 'Deploying backend APIs and managed web services to cloud infrastructure.',
    relatedFocusIds: ['backend-development', 'production-fullstack'],
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'devops',
    categoryLabel: 'DevOps & Cloud',
    role: 'Frontend Cloud Platform',
    usage: 'Deploying React and Next.js web applications with automated preview environments.',
    relatedFocusIds: ['production-fullstack'],
  },
];

export const STACK_CATEGORIES: readonly { id: StackCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'languages', label: 'Languages' },
  { id: 'devops', label: 'DevOps & Cloud' },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@Yashcodes124',
    href: 'https://github.com/Yashcodes124',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/yashwanth979',
    href: 'https://linkedin.com/in/yashwanth979',
  },
  {
    id: 'medium',
    label: 'Medium',
    handle: '@Ayashwanth',
    href: 'https://medium.com/@Ayashwanth',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'ayashwanth1124@gmail.com',
    href: 'mailto:ayashwanth1124@gmail.com',
  },
];
