export type SkillGroupId =
  | 'project-experience'
  | 'project-specific'
  | 'academic-foundation'
  | 'currently-learning'
  | 'tools';

export interface SkillEntry {
  name: string;
  provenance?: string;
}

export interface SkillGroup {
  id: SkillGroupId;
  title: string;
  subtitle: string;
  note?: string;
  items: readonly SkillEntry[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  handle: string;
  href: string;
}

export interface ArchitectureStage {
  step: string;
  label: string;
  detail: string;
}

export interface EngineeringDecision {
  title: string;
  rationale: string;
  outcome: string;
}

export interface ProjectCaseStudy {
  slug: 'truehire' | 'focusflow';
  index: '01' | '02';
  featuredTier: 'primary' | 'secondary';
  name: string;
  tagline: string;
  summary: string;
  problemStatement: string;
  repoUrl: string;
  role: string;
  highlights: readonly string[];
  stack: readonly string[];
  architectureSummary: string;
  architectureFlow: readonly ArchitectureStage[];
  capabilities: readonly {
    area: string;
    description: string;
  }[];
  decisions: readonly EngineeringDecision[];
  dataLayerNote: string;
}

export interface EngineeringPrinciple {
  number: string;
  title: string;
  summary: string;
  practice: string;
}

export const RESUME_ASSET = {
  publicPath: '/resume/Yashwanth_A_Resume.pdf',
  downloadFilename: 'Yashwanth_A_Resume.pdf',
  expectedRepoPath: 'public/resume/Yashwanth_A_Resume.pdf',
} as const;

export const PROFILE_META = {
  name: 'Yashwanth A',
  githubHandle: 'Yashcodes124',
  githubUrl: 'https://github.com/Yashcodes124',
  linkedinUrl: 'https://linkedin.com/in/yashwanth979',
  email: 'ayashwanth1124@gmail.com',
  location: 'Bengaluru, Karnataka',
  roleTitle: 'Software Developer',
  roleSubtitle: 'Full-Stack & Backend Development · Computer Science Engineering Student',
  headline: 'Designing reliable full-stack web applications with clear backend architecture.',
  lead: '7th-semester B.E. Computer Science Engineering student affiliated with VTU, building TypeScript, React, Node.js, and PostgreSQL applications while preparing for 8th-semester software development internships.',
  availabilitySummary:
    'Preparing for 8th-semester internship opportunities in full-stack, backend, web, and software development roles.',
  targetRoles: [
    'Full-Stack Developer Intern',
    'Backend Developer Intern',
    'Web Developer Intern',
    'Software Developer Intern',
  ] as const,
  education: {
    degree: 'B.E. Computer Science and Engineering',
    college: 'Bangalore College of Engineering and Technology',
    affiliation: 'VTU',
    period: '2023–2027',
    semester: '7th semester',
    cgpa: '8.3/10 up to 6th semester',
  },
} as const;

export const ABOUT_COPY = {
  heading: 'Grounded in computer science fundamentals and practical project execution.',
  paragraphs: [
    'I am a 7th-semester B.E. Computer Science and Engineering student at Bangalore College of Engineering and Technology (VTU, 2023–2027), based in Bengaluru. My work centers on building practical full-stack and backend web applications with structured data models, deterministic server logic, and clean user interfaces.',
    'Alongside academic coursework in Java, Data Structures and Algorithms, DBMS, Operating Systems, and Computer Networks, I build end-to-end projects using React, TypeScript, Node.js, Express.js, and PostgreSQL. I am currently preparing for 8th-semester software development internship opportunities where I can contribute to production codebases and grow alongside an engineering team.',
  ],
} as const;

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: 'qualcomm-ai',
    title: 'AI Upskilling Certificate: Hands-On Development from Model to App',
    issuer: 'Qualcomm Academy & Arduino',
    year: '2026',
  },
  {
    id: 'ibm-cloud',
    title: 'Cloud Computing Fundamentals',
    issuer: 'IBM',
    year: '2026',
  },
  {
    id: 'udemy-web',
    title: 'The Complete Web Development Bootcamp',
    issuer: 'Udemy',
  },
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'project-experience',
    title: 'Project Experience',
    subtitle: 'Core technologies used directly across full-stack projects',
    items: [
      { name: 'React.js' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'PostgreSQL' },
      { name: 'REST API development' },
      { name: 'JWT authentication' },
      { name: 'bcrypt' },
    ],
  },
  {
    id: 'project-specific',
    title: 'Project-Specific Technologies',
    subtitle: 'Libraries and protocols verified in specific repositories',
    items: [
      { name: 'Prisma', provenance: 'TrueHire' },
      { name: 'Drizzle ORM', provenance: 'FocusFlow' },
      { name: 'Server-Sent Events (SSE)', provenance: 'FocusFlow' },
      { name: 'OAuth', provenance: 'FocusFlow' },
    ],
  },
  {
    id: 'academic-foundation',
    title: 'Academic Foundation',
    subtitle: 'Core CS coursework and problem-solving fundamentals',
    items: [
      { name: 'Core Java' },
      { name: 'Object-Oriented Programming' },
      { name: 'Data Structures and Algorithms' },
      { name: 'DBMS' },
      { name: 'Operating Systems' },
      { name: 'Computer Networks' },
      { name: 'SQL' },
    ],
  },
  {
    id: 'currently-learning',
    title: 'Currently Learning',
    subtitle: 'Active study areas outside current featured project stacks',
    note: 'Studied through coursework and guided exercises; not used in TrueHire or FocusFlow.',
    items: [
      { name: 'Spring Boot' },
      { name: 'Java backend development' },
      { name: 'MongoDB', provenance: 'Coursework & practical examples' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Development workflow, API testing, containerization, and deployment',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Docker' },
      { name: 'Postman' },
      { name: 'Vercel' },
      { name: 'Render' },
    ],
  },
];

export const PROJECTS: readonly ProjectCaseStudy[] = [
  {
    slug: 'truehire',
    index: '01',
    featuredTier: 'primary',
    name: 'TrueHire',
    tagline: 'Evidence-based interview-readiness and deterministic role-matching platform',
    summary:
      'Connects resume parsing, multi-ATS software job discovery, deterministic skill-gap scoring, and adaptive AI mock interviews into a closed evidence loop backed by PostgreSQL.',
    problemStatement:
      'Most career tools isolate resume editing, job browsing, and interview preparation—making it difficult to verify resume claims or identify which skill gaps actually change role readiness.',
    repoUrl: 'https://github.com/Yashcodes124/TrueHire',
    role: 'Full-Stack Architecture & Implementation',
    highlights: [
      'Deterministic skill matching against a 340+ canonical engineering skill ontology with zero LLM guesswork in the scoring path.',
      'Multi-ATS role syncing across Greenhouse, Lever, and Ashby boards plus Role-Fit Radar classification.',
      'Crash-safe adaptive mock interviews writing transactional rubric evidence directly back into candidate profiles.',
    ],
    stack: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma',
      'JWT & bcrypt',
      'Zod',
      'Vitest',
    ],
    architectureSummary:
      'TrueHire separates ingestion, deterministic scoring, and rubric verification into distinct Express service modules backed by a normalized PostgreSQL schema managed with Prisma. Resume claims start unverified until mock interview evaluations transactionally upsert durable skill evidence.',
    architectureFlow: [
      {
        step: '01',
        label: 'Resume Parsing',
        detail: 'PDF, DOCX, and plain text parsed via Multer, pdf-parse, mammoth, and Zod-validated extraction.',
      },
      {
        step: '02',
        label: 'Multi-ATS Job Sync',
        detail: 'Ingests active engineering postings from public Greenhouse, Lever, and Ashby boards.',
      },
      {
        step: '03',
        label: 'Deterministic Matching',
        detail: 'Scores exact, alias, and evidence matches against a canonical ontology with What-If simulation.',
      },
      {
        step: '04',
        label: 'Adaptive Mock Interviews',
        detail: 'Persists raw answers before scoring, inserts adaptive follow-ups, and evaluates on 5 rubric dimensions.',
      },
      {
        step: '05',
        label: 'Evidence Loop Write-Back',
        detail: 'Transactionally updates verified STRONG/WEAK UserSkill proof to recalculate Role-Fit Radar.',
      },
    ],
    capabilities: [
      {
        area: 'Resume Intelligence & Tailoring',
        description:
          'Inline editing of parsed sections alongside an evidence-bounded tailoring workbench that flags vague verbs and missing metrics without inventing experience.',
      },
      {
        area: 'Role-Fit Radar & Gap Analysis',
        description:
          'Single-pass deterministic classifier grouping active roles into five actionable readiness buckets with score-lift modeling.',
      },
      {
        area: 'Application Pipeline & Admin Console',
        description:
          'Tracks roles from Saved through Offer alongside a role-gated observability console monitoring ATS sync health, parse quality, and AI request latency.',
      },
    ],
    decisions: [
      {
        title: 'Deterministic matching separated from AI generation',
        rationale:
          'LLM-based match scores fluctuate across runs and cannot be audited when candidates ask why a role ranked low.',
        outcome:
          'Match percentages, gap priorities, and What-If simulations execute deterministically against a shared ontology and explicit evidence rows.',
      },
      {
        title: 'Persist raw interview answers before AI rubric evaluation',
        rationale:
          'External AI timeouts during interview submission can lose candidate answers if persistence waits for scoring.',
        outcome:
          'Raw responses are saved transactionally first with crash-safe retry handling on 503 evaluation states.',
      },
      {
        title: 'Zod schema validation across ingestion boundaries',
        rationale:
          'External ATS feeds and uploaded resumes produce inconsistent structures that can corrupt downstream scoring.',
        outcome:
          'Strict runtime contracts validate uploads, parsed profiles, and API payloads before database writes.',
      },
    ],
    dataLayerNote:
      'PostgreSQL relational schema managed via Prisma ORM with transactional upserts for verified skill evidence, audit tables, and application states.',
  },
  {
    slug: 'focusflow',
    index: '02',
    featuredTier: 'secondary',
    name: 'FocusFlow',
    tagline: 'Calendar-aware productivity workspace with real-time focus sync and automations',
    summary:
      'Unites prioritized tasks, daily focus capacity planning, time-blocked scheduling, habit streaks, structured notes, and a server-authoritative Pomodoro timer in a single full-stack service.',
    problemStatement:
      'Spreading tasks, schedules, habits, notes, and focus timers across disconnected tools creates constant context switching and unrealistic daily workloads.',
    repoUrl: 'https://github.com/Yashcodes124/FocusFlow',
    role: 'Full-Stack Architecture & Implementation',
    highlights: [
      'Server-authoritative Pomodoro timer synchronized across browser tabs and devices via authenticated Server-Sent Events (SSE).',
      'Calendar-aware daily focus capacity physics with hourly time-blocking, conflict detection, and optional two-way Google Calendar OAuth sync.',
      'Bidirectional Markdown notes-to-tasks sync, JWT authentication with server-side token revocation, and Drizzle ORM on PostgreSQL.',
    ],
    stack: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Drizzle ORM',
      'Server-Sent Events (SSE)',
      'OAuth',
      'JWT & bcrypt',
    ],
    architectureSummary:
      'FocusFlow runs as a modular React 19 and Express 5 full-stack workspace backed by PostgreSQL and Drizzle ORM. Real-time focus state, background reminders, and event-driven workflow rules are coordinated server-side so desktop tabs and mobile companion views stay synchronized.',
    architectureFlow: [
      {
        step: '01',
        label: 'Auth & Session Layer',
        detail: 'bcryptjs hashing, JWT with server-side tokenVersion revocation, rate limiting, and optional OAuth sign-in.',
      },
      {
        step: '02',
        label: 'Capacity & Timeline Engine',
        detail: 'Deducts habit budgets and calendar meetings to compute daily focus capacity and deterministic ghost time-blocks.',
      },
      {
        step: '03',
        label: 'Server-Authoritative Timer',
        detail: 'Multiplexed SSE stream (/api/events/stream) keeps Pomodoro sessions and interruption logs synced live.',
      },
      {
        step: '04',
        label: 'Notes & Automation Engine',
        detail: 'Extracts Markdown checkboxes into synced tasks and triggers deterministic workflow rules with audit logs.',
      },
    ],
    capabilities: [
      {
        area: 'Tasks, Capacity & Day Timeline',
        description:
          'Full task CRUD with priorities, due-date filters, tags, file attachments, conflict detection against meetings, and Ripple Rebalance previews.',
      },
      {
        area: 'Live Focus Sync & QR Companion',
        description:
          'Real-time SSE timer state with context recovery breadcrumbs and short-lived HMAC-signed mobile companion links.',
      },
      {
        area: 'Habits, Bidirectional Notes & Integrations',
        description:
          'Timezone-aware habit streaks, two-way Markdown checkbox sync, optional Google Calendar OAuth2 sync, and developer API/MCP endpoints.',
      },
    ],
    decisions: [
      {
        title: 'Server-Sent Events for cross-tab focus synchronization',
        rationale:
          'Client-only timers drift across tabs and lose interruption context when a browser tab sleeps or reloads.',
        outcome:
          'An authenticated SSE stream broadcasts authoritative timer transitions and automation alerts without WebSocket overhead.',
      },
      {
        title: 'Server-side JWT revocation via tokenVersion',
        rationale:
          'Stateless JWTs remain valid until expiry even after a user signs out unless checked against persisted session state.',
        outcome:
          'Incrementing tokenVersion on logout immediately invalidates active sessions while keeping middleware lightweight.',
      },
      {
        title: 'Type-safe SQL schemas with Drizzle ORM',
        rationale:
          'Complex scheduling, habit check-ins, and capacity queries benefit from explicit SQL control with TypeScript safety.',
        outcome:
          'Schema definitions stay close to PostgreSQL semantics and are verified with automated unit and integration test suites.',
      },
    ],
    dataLayerNote:
      'PostgreSQL database modeled with Drizzle ORM (drizzle-orm and drizzle-kit), paired with pg-boss background jobs and automated Vitest / Node integration tests.',
  },
];

export const ENGINEERING_PRINCIPLES: readonly EngineeringPrinciple[] = [
  {
    number: '01',
    title: 'Structured Relational Data Modeling',
    summary: 'Design schemas around real domain invariants before writing endpoint handlers.',
    practice:
      'Use normalized PostgreSQL tables, explicit foreign keys, and runtime payload validation with Zod so bad inputs fail early at API boundaries.',
  },
  {
    number: '02',
    title: 'Deterministic Logic Over Black Boxes',
    summary: 'Keep core scoring, scheduling, and state transitions predictable and testable.',
    practice:
      'Separate pure domain functions from HTTP transport and UI rendering so edge cases can be verified with fast unit and integration tests.',
  },
  {
    number: '03',
    title: 'Security & Reliability as Defaults',
    summary: 'Treat authentication, session lifecycle, and failure recovery as first-class requirements.',
    practice:
      'Hash credentials with bcrypt, enforce explicit JWT revocation paths, persist user input before external calls, and handle loading or network failures gracefully.',
  },
  {
    number: '04',
    title: 'Clarity in Code and Interfaces',
    summary: 'Build interfaces and codebases that stay readable as features expand.',
    practice:
      'Favor modular components, strict TypeScript interfaces, accessible semantics, and restraint over visual noise.',
  },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/Yashcodes124',
    href: PROFILE_META.githubUrl,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/yashwanth979',
    href: PROFILE_META.linkedinUrl,
  },
  {
    id: 'email',
    label: 'Email',
    handle: PROFILE_META.email,
    href: `mailto:${PROFILE_META.email}`,
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
