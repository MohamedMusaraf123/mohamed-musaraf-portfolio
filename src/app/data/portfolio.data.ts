/**
 * Single source of truth for every word, number and link on the site.
 * Components only render what is in this file.
 *
 * Missing facts are written as `todo('...')`. In development (`npm start`)
 * they render as amber "[...]" placeholders, so you can see what to add;
 * the production build leaves them out. They are tracked in TODO.md. To
 * fill one in, replace `todo('Project name?')` with the real string.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** A fact that is still missing. An amber placeholder in development; left out in production. */
export interface Todo {
  readonly todo: string;
}

/** Text that is either known, or still a placeholder. */
export type Txt = string | Todo;

export const todo = (label: string): Todo => ({ todo: label });

export const isTodo = (value: unknown): value is Todo =>
  typeof value === 'object' && value !== null && 'todo' in value;

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'mail'
  | 'linkedin'
  | 'github'
  | 'file'
  | 'menu'
  | 'close'
  | 'shield-check'
  | 'git-branch'
  | 'zap'
  | 'key'
  | 'smartphone'
  | 'heart-pulse'
  | 'plug'
  | 'sprout'
  | 'map-pin';

export interface LinkItem {
  readonly label: string;
  /** A real URL / mailto, or a placeholder: a non-clickable amber tag in development, left out in production. */
  readonly href: Txt;
  readonly icon?: IconName;
  /** Accessible name when the visible label is not descriptive enough. */
  readonly ariaLabel?: string;
}

export interface NavLink {
  readonly label: string;
  readonly anchor: string;
}

export interface Stat {
  readonly value: string;
  readonly label: string;
}

/** A value in the hero code card: rendered with syntax highlighting. */
export type CodeValue = string | boolean | readonly string[];

export interface CodeEntry {
  readonly key: string;
  readonly value: CodeValue;
}

export interface TerminalLine {
  readonly tool: string;
  readonly text: string;
}

export type MockupKind = 'permit-dashboard' | 'form-engine' | 'viewer-3d';

export interface CaseStudy {
  readonly id: string;
  readonly domain: string;
  readonly role: string;
  readonly title: string;
  readonly problem: Txt;
  readonly bullets: readonly string[];
  readonly stats: readonly Stat[];
  readonly stack: readonly string[];
  /** Which built-in HTML/CSS mockup to show when there is no screenshot. */
  readonly mockup: MockupKind;
  /** Path to a real screenshot (e.g. 'images/permits.webp' in /public). Replaces the mockup when set. */
  readonly screenshot?: string;
  readonly screenshotAlt?: string;
}

export interface SideProject {
  readonly icon: IconName;
  readonly kicker: string;
  readonly title: Txt;
  readonly description: string;
  readonly note?: Txt;
  readonly link?: LinkItem;
  readonly tags: readonly string[];
}

export interface JourneyStep {
  readonly when: string;
  readonly title: string;
  readonly detail: string;
}

export interface Principle {
  readonly icon: IconName;
  readonly title: string;
  readonly body: string;
}

export interface SkillGroup {
  readonly name: string;
  readonly skills: readonly string[];
}

export interface Portfolio {
  readonly seo: {
    readonly title: string;
    readonly description: string;
    /** Public URL of the deployed site, used for canonical / og:url / JSON-LD. */
    readonly siteUrl: Txt;
    /** Absolute URL of a 1200x630 social preview image. */
    readonly ogImage: Txt;
  };
  readonly person: {
    readonly name: string;
    readonly shortName: string;
    readonly initials: string;
    readonly role: string;
    readonly location: string;
    readonly city: string;
    readonly region: string;
    readonly country: string;
    readonly email: string;
    readonly photo: Txt;
  };
  readonly experience: {
    readonly title: string;
    readonly company: string;
    readonly place: string;
    readonly period: string;
  };
  readonly education: {
    readonly degree: string;
    readonly school: string;
    readonly university: string;
    readonly place: string;
    readonly year: string;
    readonly grade: string;
  };
  readonly links: {
    readonly email: LinkItem;
    readonly linkedin: LinkItem;
    readonly github: LinkItem;
    readonly resume: LinkItem;
  };
  readonly nav: {
    readonly logo: string;
    readonly domain: string;
    readonly links: readonly NavLink[];
    readonly cta: NavLink;
  };
  readonly hero: {
    readonly badge: string;
    readonly headline: { readonly before: string; readonly highlight: string; readonly after: string };
    readonly summary: string;
    readonly primaryCta: NavLink;
    readonly codeFile: string;
    readonly codeVar: string;
    readonly code: readonly CodeEntry[];
    readonly terminalCommand: string;
    readonly terminal: readonly TerminalLine[];
  };
  readonly stats: readonly Stat[];
  readonly marquee: { readonly label: string; readonly items: readonly string[] };
  readonly work: {
    readonly eyebrow: string;
    readonly title: string;
    readonly intro: string;
    readonly mockupCaption: string;
    readonly cases: readonly CaseStudy[];
    readonly moreTitle: string;
    readonly more: readonly SideProject[];
  };
  readonly journey: {
    readonly eyebrow: string;
    readonly title: string;
    readonly steps: readonly JourneyStep[];
  };
  readonly about: {
    readonly eyebrow: string;
    readonly title: string;
    readonly story: readonly string[];
    readonly principlesTitle: string;
    readonly principles: readonly Principle[];
    readonly toolboxTitle: string;
    readonly toolbox: readonly SkillGroup[];
  };
  readonly contact: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
  };
  readonly footer: string;
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const EMAIL = 'mohamedmuj123@gmail.com';

export const PORTFOLIO: Portfolio = {
  seo: {
    title: 'Mohamed Musaraf T · Full Stack Developer (Angular, Node.js)',
    description:
      'Full Stack Developer in Coimbatore, India with 3+ years building real-time, offline-first web and mobile apps with Angular, TypeScript, Node.js and PostgreSQL, backed by Playwright, Jest and Karma test suites.',
    siteUrl: todo('Public site URL needed'),
    ogImage: todo('Social preview image needed'),
  },

  person: {
    name: 'Mohamed Musaraf T',
    shortName: 'Musaraf',
    initials: 'MM',
    role: 'Full Stack Developer (Angular, Node.js)',
    location: 'Coimbatore, Tamil Nadu, India',
    city: 'Coimbatore',
    region: 'Tamil Nadu',
    country: 'India',
    email: EMAIL,
    photo: 'images/musaraf-profile.jpg',
  },

  experience: {
    title: 'Software Engineer (Full Stack Developer)',
    company: 'Annam Software Private Limited',
    place: 'Coimbatore',
    period: 'Sep 2023 – Present',
  },

  education: {
    degree: 'B.E. Electronics & Communication Engineering',
    school: 'Saranathan College of Engineering',
    university: 'Anna University',
    place: 'Tiruchirappalli',
    year: '2023',
    grade: 'CGPA 8.70/10',
  },

  links: {
    email: { label: 'Email me', href: `mailto:${EMAIL}`, icon: 'mail', ariaLabel: `Email ${EMAIL}` },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mohamed-musaraf-t',
      icon: 'linkedin',
      ariaLabel: 'LinkedIn profile (opens in a new tab)',
    },
    github: {
      label: 'GitHub',
      href: 'https://github.com/MohamedMusaraf123',
      icon: 'github',
      ariaLabel: 'GitHub profile (opens in a new tab)',
    },
    resume: {
      label: 'Resume',
      href: 'https://drive.google.com/file/d/1NDuLncEUa78NaxpHfqfQXs0F4worqKTb/view?usp=drivesdk',
      icon: 'file',
      ariaLabel: 'Resume (opens in a new tab)',
    },
  },

  nav: {
    logo: 'MM',
    domain: 'musaraf.dev',
    links: [
      { label: 'Work', anchor: 'work' },
      { label: 'Journey', anchor: 'journey' },
      { label: 'About', anchor: 'about' },
      { label: 'Contact', anchor: 'contact' },
    ],
    cta: { label: "Let's talk", anchor: 'contact' },
  },

  hero: {
    badge: 'Open to new full-stack & Angular roles',
    headline: {
      before: "Hey, I'm Musaraf. I build apps that ",
      highlight: 'sync in real time',
      after: ', work offline, and ship with tests.',
    },
    summary:
      'Full Stack Developer (Angular, Node.js) in Coimbatore with 3+ years building scalable web and mobile apps across healthcare, trading, agriculture, industrial safety and document management.',
    primaryCta: { label: "See what I've built", anchor: 'work' },
    codeFile: 'musaraf.ts',
    codeVar: 'musaraf',
    code: [
      { key: 'role', value: 'Full Stack Developer' },
      { key: 'base', value: 'Coimbatore, India' },
      { key: 'frontend', value: ['Angular', 'TypeScript', 'NGRX'] },
      { key: 'backend', value: ['Node.js', 'Express', 'PHP'] },
      { key: 'data', value: ['PostgreSQL', 'MySQL', 'MariaDB'] },
      { key: 'realtime', value: true },
      { key: 'offlineFirst', value: true },
    ],
    terminalCommand: 'npm run test:all',
    terminal: [
      { tool: 'jest', text: '220+ REST API specs' },
      { tool: 'playwright', text: '70+ end-to-end specs' },
      { tool: 'karma', text: '400+ unit specs' },
    ],
  },

  stats: [
    { value: '3+', label: 'years shipping full-stack' },
    { value: '17→22', label: 'Angular versions upgraded' },
    { value: '690+', label: 'automated tests written' },
    { value: '5', label: 'industries delivered for' },
  ],

  marquee: {
    label: 'Tech I work with',
    items: [
      'Angular',
      'TypeScript',
      'Node.js',
      'NGRX',
      'RxJS',
      'PostgreSQL',
      'WebSockets',
      'PlayCanvas',
      'WebGPU',
      'Playwright',
      'Jest',
      'GitLab CI/CD',
      'React',
      'MySQL',
      'Cordova',
      'ECharts',
    ],
  },

  work: {
    eyebrow: 'Selected work',
    title: 'Things I’ve built and shipped',
    intro: 'Three products from industrial safety, where real-time data and reliable releases matter.',
    mockupCaption: 'Illustrative mockup — real screenshot coming',
    cases: [
      {
        id: 'permit-platform',
        domain: 'Industrial safety',
        role: 'Full-stack developer',
        title: 'Contractor Work Permit Management Platform',
        problem:
          'A new platform that takes contractor work permits from paper to digital, for the lakhs of workers who need a permit every day.',
        bullets: [
          'Upgraded Angular across five major versions (17 → 22), resolving Angular Material breaking changes and TypeScript errors.',
          'Real-time sync: Sequelize hooks broadcast WebSocket events into an NGRX store, keeping every connected client consistent.',
          'In-app notification centre with Web Push, plus an ECharts dashboard backed by 9 stored procedures.',
        ],
        stats: [
          { value: '17→22', label: 'Angular upgrade' },
          { value: '220+', label: 'Jest REST API tests' },
          { value: '70+', label: 'Playwright e2e tests' },
        ],
        stack: ['Angular', 'NGRX', 'Node.js', 'Express.js', 'MariaDB', 'WebSockets'],
        mockup: 'permit-dashboard',
      },
      {
        id: 'form-engine',
        domain: 'Industrial safety',
        role: 'Full-stack developer',
        title: 'Dynamic Work Permit Form Engine',
        problem:
          'Every permit type needs its own form. One configurable engine renders all of them from JSON templates, so a new form is a template, not new code.',
        bullets: [
          'Framework-agnostic TypeScript form engine shared by Angular and Node.js: 16 field types, validation and conditional visibility.',
          'Template-driven multi-stage approval workflow with send-back, close, reopen and revision history.',
          '10 REST endpoints and 13 Angular components; gap-free permit numbers using PostgreSQL advisory locks.',
        ],
        stats: [
          { value: '16', label: 'field types' },
          { value: '10', label: 'permit-type JSON templates' },
          { value: '400+', label: 'Jasmine / Karma unit tests' },
        ],
        stack: ['Angular', 'TypeScript', 'Node.js', 'PostgreSQL', 'Sequelize', 'Jasmine'],
        mockup: 'form-engine',
      },
      {
        id: 'safety-3d',
        domain: 'Safety training',
        role: 'Full-stack developer',
        title: '3D Safety Training & Site Walkthrough',
        problem:
          'New users need lockout (LOTO) training and a walkthrough of the site before they start work. This brings both into one 3D experience.',
        bullets: [
          'Gaussian-splat 3D viewer in Angular with procedure steps, equipment markers, exams and score cards.',
          'Live training sessions: REST endpoints plus WebSocket pub/sub syncing the trainer’s scene state to trainees.',
          'Performance mode (half-resolution, per-platform splat budgets, LOD tuning), a WebGPU/WebGL2 renderer toggle and Gamepad API navigation — packaged as a shared Git submodule built in GitLab CI.',
        ],
        stats: [
          { value: '20+', label: 'Angular components' },
          { value: '4', label: 'REST endpoints + WebSocket pub/sub' },
          { value: '2', label: 'renderers: WebGPU / WebGL2' },
        ],
        stack: ['Angular', 'PlayCanvas', 'WebGPU', 'WebSockets', 'Node.js'],
        mockup: 'viewer-3d',
      },
    ],
    moreTitle: 'And a few more I loved building',
    more: [
      {
        icon: 'key',
        kicker: 'Microservice',
        title: 'License-key service',
        description:
          'Node.js microservice issuing domain-bound keys with validity windows, and validating them as valid, invalid or expired.',
        tags: ['Node.js'],
      },
      {
        icon: 'smartphone',
        kicker: 'Mobile',
        title: 'Offline-first mobile apps',
        description:
          'QR scanning, media capture, gallery picker, file upload, live location and auto-sync on reconnect.',
        note: todo('Team size I led?'),
        tags: ['AngularJS', 'Cordova', 'SQLite'],
      },
      {
        icon: 'heart-pulse',
        kicker: 'Healthcare RBAC portal',
        title: todo('Project name?'),
        description: 'Google Sign-In, dynamic page rendering, and separate patient, doctor and therapist interfaces.',
        tags: ['RBAC', 'Google Sign-In'],
      },
      {
        icon: 'plug',
        kicker: 'Integrations',
        title: 'Payments, sync & documents',
        description:
          'Razorpay payments, GitLab API task sync, SMTP email, and AWS S3 document management with a digital signature pad.',
        tags: ['Razorpay', 'GitLab API', 'SMTP', 'AWS S3'],
      },
      {
        icon: 'sprout',
        kicker: 'Academic research',
        title: 'Automatic soil-moisture irrigation',
        description: 'Arduino-based irrigation system, published in IJSREM Vol. 05, Issue 08, Aug 2021.',
        tags: ['Arduino', 'IJSREM'],
      },
    ],
  },

  journey: {
    eyebrow: 'Journey',
    title: 'How I got here',
    steps: [
      {
        when: '2021',
        title: 'Published research',
        detail: 'Arduino automatic soil-moisture irrigation system, published in IJSREM Vol. 05, Issue 08, Aug 2021.',
      },
      {
        when: '2023',
        title: 'B.E. Electronics & Communication Engineering',
        detail: 'Saranathan College of Engineering (Anna University), Tiruchirappalli · CGPA 8.70/10.',
      },
      {
        when: 'Sep 2023',
        title: 'Joined Annam Software',
        detail: 'Software Engineer (Full Stack Developer), Annam Software Private Limited, Coimbatore.',
      },
      {
        when: 'Now',
        title: 'Shipping at full speed',
        detail: 'Angular 22, WebGPU training, CI/CD, and hundreds of automated tests.',
      },
    ],
  },

  about: {
    eyebrow: 'About',
    title: 'A full-stack developer who ships with tests',
    story: [
      'I’m Mohamed Musaraf T, a Full Stack Developer (Angular, Node.js) based in Coimbatore, Tamil Nadu. For 3+ years I’ve built scalable web and mobile apps with Angular, TypeScript, Node.js, PHP, MySQL and PostgreSQL — across healthcare, trading, agriculture, industrial safety and document management.',
      'My work spans role-based access control, real-time communication, offline-first mobile apps and payment integrations. I care as much about how software reaches people as how it is written: GitLab CI/CD, Playwright and Jest test suites, and an MR-review Git workflow.',
      'I studied Electronics & Communication Engineering at Saranathan College of Engineering, and since September 2023 I’ve been a Software Engineer at Annam Software Private Limited.',
    ],
    principlesTitle: 'How I work',
    principles: [
      {
        icon: 'shield-check',
        title: 'If it ships, it’s tested',
        body: 'Playwright for end-to-end flows, Jest + Supertest for REST APIs, Jasmine/Karma for units.',
      },
      {
        icon: 'git-branch',
        title: 'Release without fear',
        body: 'Feature branches, MR reviews, protected branches, and tag-based GitLab CI/CD with environment-specific builds.',
      },
      {
        icon: 'zap',
        title: 'Built for the real world',
        body: 'Real-time sync, offline-first storage and performance modes.',
      },
    ],
    toolboxTitle: 'My toolbox',
    toolbox: [
      {
        name: 'Frontend',
        skills: [
          'Angular', 'TypeScript', 'JavaScript', 'AngularJS', 'React.js', 'HTML5', 'CSS3', 'SCSS',
          'Tailwind CSS', 'Angular Material', 'NGRX', 'RxJS', 'PWA', 'PlayCanvas', 'WebGL/WebGPU', 'OpenLayers',
        ],
      },
      {
        name: 'Backend',
        skills: ['Node.js', 'Express.js', 'PHP', 'REST APIs', 'WebSockets', 'OAuth 2.0', 'JWT', 'Azure AD SSO (MSAL)', 'PM2'],
      },
      {
        name: 'Databases & Storage',
        skills: ['MySQL', 'PostgreSQL', 'MariaDB', 'SQLite', 'Sequelize ORM', 'AWS S3'],
      },
      { name: 'Mobile', skills: ['Apache Cordova', 'Firebase Cloud Messaging', 'Android Studio'] },
      { name: 'Data Visualization', skills: ['Apache ECharts', 'Chart.js', 'Recharts'] },
      { name: 'Integrations', skills: ['Razorpay', 'GitLab API', 'SMTP', 'Service Workers (Web Push)'] },
      { name: 'Testing', skills: ['Playwright', 'Jest', 'Supertest', 'Jasmine', 'Karma', 'Vitest'] },
      { name: 'DevOps & Tools', skills: ['Git', 'GitLab CI/CD', 'GitHub', 'Postman', 'PowerShell'] },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Got a product that needs to be fast, real-time and well tested? I’m in.',
    subtitle: 'Open to new full-stack & Angular roles. Based in Coimbatore, India.',
  },

  footer: '© 2026 Mohamed Musaraf T · Coimbatore, India',
};
