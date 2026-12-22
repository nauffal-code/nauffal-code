import type {
  CertificationItem,
  ExperienceItem,
  LanguageItem,
  Project,
  ServiceItem,
  SkillGroup,
} from '../types/portfolio';

export const PROFILE = {
  fullName: 'Naufal Rizky',
  brandName: 'nauffal.code;',
  role: 'Full-Stack Web Developer',
  secondaryRole: 'Front-End Developer',
  location: 'Bogor, West Java, Indonesia',
  status: '5th-Semester Information Systems Student',
  availability: 'Open to internships, junior roles, and freelance projects',
  email: 'nauffal2005@gmail.com',
  cvPath: '/assets/aistudio/Naufal_Nur_Rizky_CV_Full-stack_Web_Developer_2606857f.pdf',
  cvDownloadName: 'Naufal_Nur_Rizky_CV_Full-stack_Web_Developer.pdf',
  heroImage: '/src/assets/images/hero_workspace_desk_1797748073739.jpg',
  heroImageAlt: 'Minimalist software developer desk with laptop, slate-navy notebook, and morning window light',
  summary:
    'Full-Stack and Front-End Web Developer building responsive web applications, reusable UI components, and database-driven systems through internship experience, university coursework, and independent builds. Combines modern JavaScript frameworks (React, Next.js, TypeScript, Node.js) with Python (Django) and relational databases — plus 200+ hours of hands-on web development instruction.',
  socials: {
    github: 'https://github.com/nauffal-rizky',
    linkedin: 'https://www.linkedin.com/in/naufal-rizky-3a3b70243/',
    instagram: 'https://www.instagram.com/2econd.code/',
    tiktok: 'https://www.tiktok.com/@2econd.code',
  },
  logos: {
    light: {
      lg: '/assets/aistudio/lg-logo-nobg_e4bff500.png',
      md: '/assets/aistudio/md-logo-nobg_48ba16ac.png',
      sm: '/assets/aistudio/sm-logo-nobg_9a94ed7d.png',
    },
    dark: {
      lg: '/assets/aistudio/lg-logo-dark-nobg_31683e14.png',
      md: '/assets/aistudio/md-logo-dark-nobg_674d7cd1.png',
      sm: '/assets/aistudio/sm-logo-dark-nobg_0c8c092a.png',
    },
  },
  proofHighlights: [
    { value: '3.68 / 4.00', label: 'Current GPA · Universitas Binaniaga Indonesia' },
    { value: '4 Months', label: 'Remote Front-End Internship · PT Kawan Kerja Indonesia' },
    { value: '200+ Hours', label: 'Web Dev Teaching · Yayasan Cipta Mandiri (2022–2026)' },
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'Java', 'HTML', 'CSS'],
  },
  {
    category: 'Front-End',
    items: ['React.js', 'Next.js', 'Vue.js', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Back-End',
    items: ['Node.js', 'Express.js', 'Django', 'REST APIs'],
  },
  {
    category: 'Databases & Tools',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Git & GitHub', 'Postman', 'Figma'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-frontend',
    key: 'frontend_dev',
    title: 'Front-End Development',
    summary:
      'Responsive interfaces built from Figma designs into clean, maintainable React, Next.js, and Tailwind CSS components across desktop and mobile.',
    deliverables: ['Responsive UI implementation', 'Reusable component systems', 'Performance & accessibility polish'],
  },
  {
    id: 'srv-backend',
    key: 'backend_dev',
    title: 'Back-End Development',
    summary:
      'Structured server-side logic, RESTful APIs, input validation, and authentication workflows using Node.js, Express, or Python (Django).',
    deliverables: ['REST API architecture', 'Validation & error handling', 'Authentication & payment flows'],
  },
  {
    id: 'srv-fullstack',
    key: 'fullstack_dev',
    title: 'Full-Stack Development',
    summary:
      'End-to-end web applications uniting UI engineering, server-side endpoints, and relational or document databases into a cohesive deployable product.',
    deliverables: ['Complete web apps', 'API-to-database integration', 'Deployment & handoff docs'],
  },
  {
    id: 'srv-web',
    key: 'web_dev',
    title: 'Web Development',
    summary:
      'Fast, mobile-first portfolio websites, landing pages, digital invitations, and small-business sites engineered with clear SEO and clean typography.',
    deliverables: ['Custom landing & portfolio sites', 'SEO & Open Graph setup', 'Responsive optimization'],
  },
  {
    id: 'srv-uiux',
    key: 'uiux_dev',
    title: 'UI/UX Implementation',
    summary:
      'Thoughtful layout hierarchy, spacing systems, interactive states, and consistent design tokens that make web applications clear and effortless to use.',
    deliverables: ['Design-system tokens', 'Information hierarchy', 'Usability & mobile refinement'],
  },
  {
    id: 'srv-database',
    key: 'db_dev',
    title: 'Database Development',
    summary:
      'Relational schema design, migrations, and structured data modeling with PostgreSQL, MySQL, or MongoDB to keep application state reliable.',
    deliverables: ['Normalized schema design', 'Query optimization', 'Structured data modeling'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-kawan-kerja',
    type: 'work',
    organization: 'PT Kawan Kerja Indonesia',
    role: 'Front-End Developer Intern',
    location: 'Remote',
    period: 'February 2025 – May 2025',
    isCurrent: false,
    meta: 'EdTech LMS Platform',
    highlights: [
      'Built responsive front-end interfaces and reusable UI components for a coding-focused EdTech LMS platform (similar to Ruangguru) using Next.js, Tailwind CSS, and Node.js.',
      'Implemented user-facing workflows for class and tutor selection, payment gateway integration, and core LMS features connected to Node.js back-end services.',
      'Translated UI/UX designs into clean, responsive layouts ensuring visual consistency and usability across desktop and mobile devices.',
      'Collaborated with a cross-functional team through feature implementation, debugging, testing, documentation, and final delivery.',
      'Produced technical presentations, documentation, and knowledge-sharing materials supporting internal learning and team communication.',
    ],
  },
  {
    id: 'exp-yayasan',
    type: 'volunteer',
    organization: 'Yayasan Cipta Mandiri',
    role: 'Computer Tutor',
    location: 'Bogor, Indonesia',
    period: '2022 – 2026',
    isCurrent: false,
    meta: '200+ Hours · 5+ Classes · 20+ Students',
    highlights: [
      'Delivered 200+ hours of hands-on web development training across 5+ classes, teaching 20+ elementary and high school students foundational programming skills.',
      'Developed structured, level-appropriate learning materials covering HTML, CSS, and JavaScript, adapting technical concepts to varied comprehension levels.',
      'Guided students through practical coding exercises and project-based web builds to strengthen logical thinking, problem-solving, and technical confidence.',
    ],
  },
];

export const EDUCATION: ExperienceItem[] = [
  {
    id: 'edu-unbin',
    type: 'education',
    organization: 'Universitas Binaniaga Indonesia',
    role: 'Bachelor of Information Systems (S1)',
    location: 'Bogor, Indonesia',
    period: 'September 2024 – Present',
    isCurrent: true,
    meta: '5th Semester · GPA 3.68 / 4.00',
    highlights: [
      'Pursuing an undergraduate degree in Information Systems with a focus on full-stack web engineering, relational database design, and systems analysis.',
    ],
    coursework: [
      'Object-Oriented Programming',
      'Database Management Systems',
      'Information Systems Analysis',
      'IT Infrastructure',
      'Algorithms & Data Structures',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-efset',
    title: 'EF SET English Certificate — B2 Upper Intermediate (53/100)',
    issuer: 'EF Standard English Test',
    issuedLabel: 'September 2026',
    detail: 'Reading: C1 Advanced (65/100) · Listening: A2 Elementary (40/100)',
    credentialId: 'EE8nD1',
  },
  {
    id: 'cert-kki',
    title: 'Certificate of Apprenticeship',
    issuer: 'PT Kawan Kerja Indonesia',
    issuedLabel: 'May 2025',
  },
  {
    id: 'cert-dicoding-3',
    title: 'Belajar Fundamental Front-End Web Development',
    issuer: 'Dicoding Indonesia',
    issuedLabel: 'October 2022',
  },
  {
    id: 'cert-dicoding-2',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    issuedLabel: 'September 2022',
  },
  {
    id: 'cert-dicoding-1',
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    issuedLabel: 'September 2022',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { language: 'Bahasa Indonesia', proficiency: 'Native' },
  {
    language: 'English',
    proficiency: 'B2 Upper Intermediate',
    note: 'EF SET 53/100 — Reading C1, Listening A2',
  },
  { language: 'Japanese', proficiency: 'Conversational' },
];

export const PROJECTS: Project[] = [
  // Flagship CV Projects
  {
    id: 'dapurku-umkm-marketplace',
    slug: 'dapurku-umkm-marketplace',
    title: 'Dapurku — UMKM Marketplace',
    subtitle: 'Full-stack e-commerce platform for micro, small, and medium culinary enterprises.',
    category: 'flagship',
    ownership: 'Personal Project',
    year: '2025–2026',
    stack: ['Python', 'Django', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    filterTags: ['Python', 'Django', 'MySQL', 'JavaScript'],
    thumbnailUrl: '/src/assets/images/project_dapurku_marketplace_1797748075048.jpg',
    thumbnailAlt: 'Artisan Indonesian culinary snacks beside a clean modern laptop showing a marketplace storefront',
    accentColor: '#2f855a',
    repoUrl: 'https://github.com/nauffal-rizky/dapurku',
    featured: true,
    sortOrder: 1,
    summary:
      'Marketplace-style web application enabling Indonesian UMKM sellers to publish products, manage orders, and review store analytics while giving buyers seamless browsing, cart, address management, and checkout workflows.',
    caseStudy: {
      overview:
        'Dapurku is a full-stack marketplace built with Django 5.2 and MySQL designed to give local micro, small, and medium businesses (UMKM) a focused digital storefront without the friction of oversized enterprise platforms.',
      problem:
        'Small food and craft merchants often rely solely on ad-hoc chat orders, making catalog discovery, inventory updates, shipping address tracking, and transaction visibility hard to manage consistently.',
      solution:
        'Built a role-aware Django application with distinct buyer and UMKM seller registration paths, dedicated seller CRUD screens for product listings, shopping cart and order pipelines, shipping address management, community pages, and payment gateway integration hooks.',
      role: 'Solo Full-Stack Developer — architecture, Django models/views, MySQL schema, responsive templates, analytics utility, and payment integration setup.',
      architecture: [
        'Django 5.2 MVC monolith separating core analytics utilities (`core/utils/analytics.py`) from the `umkm` commerce app.',
        'MySQL relational database configured with `PyMySQL` / `mysqlclient` and custom management commands (`reset_auto_increment`).',
        'Dual-role account onboarding (Buyer vs. UMKM Seller) with protected seller-only product create, edit, and delete views.',
        'Payment gateway integration layers using Xendit and Midtrans dependencies configured through environment variables.',
      ],
      keyFeatures: [
        'Dual registration flow distinguishing buyers from UMKM merchants',
        'Product catalog browsing, detail views, cart management, and order tracking',
        'Seller product management dashboard (add, edit, and remove listings)',
        'User profile and multi-address shipping management',
        'Community section and store analytics page (`analisisdata`)',
        'Automated test suite foundation with `pytest` and `pytest-cov`',
      ],
      challenges: [
        {
          challenge: 'Supporting separate buyer and merchant workflows inside one cohesive codebase.',
          resolution:
            'Separated merchant-facing templates and form actions under `umkm/templates/pages/umkm/` while reusing shared layout primitives (`base.html`, `ProductBox.html`).',
        },
        {
          challenge: 'Handling local media uploads and external payment configuration cleanly.',
          resolution:
            'Structured dedicated `media/product_images` and `media/profile_images` directories alongside `python-decouple` environment configuration so keys remain decoupled from application logic.',
        },
      ],
      outcome:
        'Delivered a working end-to-end Django e-commerce application demonstrating relational modeling, multi-role workflows, seller CRUD, analytics presentation, and Indonesian payment integration readiness.',
    },
  },
  {
    id: 'education-quiz-django',
    slug: 'education-quiz-django',
    title: 'Education Quiz Web Application (Django)',
    subtitle: 'Interactive subject-based quiz platform with difficulty tiers and authentication.',
    category: 'flagship',
    ownership: 'Academic Project',
    year: '2025',
    stack: ['Python', 'Django', 'Relational DB', 'HTML', 'CSS', 'JavaScript'],
    filterTags: ['Python', 'Django', 'JavaScript'],
    thumbnailUrl: '/src/assets/images/project_edu_quiz_app_1797748075215.jpg',
    thumbnailAlt: 'Minimalist academic desk with laptop, tablet, notebook, and cobalt pen in bright daylight',
    accentColor: '#0a66c2',
    repoUrl: 'https://github.com/nauffal-rizky/Education-App_Django',
    featured: true,
    sortOrder: 2,
    summary:
      'Django-powered educational quiz platform featuring normalized Subject and Question models, easy/medium/hard difficulty tiers, user authentication, interactive quiz scoring, and an automated question-fetching command.',
    caseStudy: {
      overview:
        'Developed as an academic software engineering build, this Education Quiz Web Application pairs Django’s ORM and templating engine with interactive front-end JavaScript to let learners sign up, select quizzes by subject and difficulty, and review scored outcomes.',
      problem:
        'Students practicing foundational subjects need lightweight, structured self-assessment tools that organize questions cleanly by topic and difficulty without relying on static PDFs or manual grading.',
      solution:
        'Modeled relational `Subject` and `Question` entities with four multiple-choice options, validated answer keys, and difficulty choices (`easy`, `medium`, `hard`), paired with a custom Django management command (`fetch_questions.py`) to populate question banks programmatically.',
      role: 'Developer — relational schema design, Django models/forms/views, custom CLI seeding command, authentication templates, and quiz interaction flow.',
      architecture: [
        'Normalized Django ORM models (`Subject` 1-to-many `Question` with `on_delete=models.CASCADE`).',
        'Structured template flow covering `frontpage`, `signup`, `login`, `quizpage`, and `resultpage`.',
        'Custom management command (`edu_app/management/commands/fetch_questions.py`) for repeatable question ingestion.',
        'Django Admin registration (`admin.py`) enabling rapid question bank curation.',
      ],
      keyFeatures: [
        'User registration and login flows built with Django authentication',
        'Subject-categorized multiple-choice questions across Easy, Medium, and Hard tiers',
        'Interactive quiz interface with clear progression and result summary page',
        'Automated question import via custom `fetch_questions` management command',
        'Admin dashboard support for managing subjects and question banks',
      ],
      challenges: [
        {
          challenge: 'Populating a rich, consistent bank of questions without tedious manual entry.',
          resolution:
            'Implemented a dedicated Django management command (`fetch_questions.py`) so quiz data can be fetched and persisted directly into the relational schema.',
        },
        {
          challenge: 'Keeping quiz evaluation logic clean and maintainable across difficulty tiers.',
          resolution:
            'Enforced explicit `difficulty` choices and canonical `correct_option` fields directly on the `Question` model, keeping view evaluation straightforward and predictable.',
        },
      ],
      outcome:
        'A clean, structured full-stack Django learning app connecting relational database modeling, CLI automation, authentication, and responsive front-end quiz UX.',
    },
  },
  {
    id: 'content-creator-portfolio',
    slug: 'content-creator-portfolio',
    title: 'Content Creator & Multimedia Portfolio',
    subtitle: 'Editorial showcase for video production, short-form storytelling, and motion graphics.',
    category: 'flagship',
    ownership: 'Personal Project',
    year: '2026',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Cloudflare Workers'],
    filterTags: ['React', 'TypeScript', 'Tailwind CSS'],
    thumbnailUrl: '/src/assets/images/project_creator_portfolio_1797748075004.jpg',
    thumbnailAlt: 'Minimalist creator studio desk with reference monitor displaying color waveforms and a compact camera',
    accentColor: '#2a2d3e',
    liveUrl: 'https://contentcreator.nauffal2005.workers.dev',
    repoUrl: 'https://github.com/nauffal-rizky/content-creator-web-portfolio',
    featured: true,
    sortOrder: 3,
    summary:
      'Dedicated digital portfolio built with React 19, TypeScript, Vite, and Tailwind CSS v4 on Cloudflare Workers to showcase video production, short-form storytelling, motion graphics, and digital content strategy.',
    caseStudy: {
      overview:
        'A separate creative identity site deliberately decoupled from the developer portfolio so multimedia production work — video editing, short-form reels, motion graphics, and content strategy — shines without diluting primary software engineering positioning.',
      problem:
        'Mixing cinematic showreels and creative production case studies with software architecture work confuses both engineering recruiters and media clients looking for quick, domain-relevant proof.',
      solution:
        'Architected a modular React 19 + TypeScript single-page application featuring a curated Works gallery, full case study views, interactive Video Modal player, capabilities overview, experience strip, error boundary handling, and edge deployment via Cloudflare Workers.',
      role: 'Solo Designer & Front-End Engineer — UX architecture, modular TypeScript components, video modal experience, responsive styling, and Cloudflare deployment.',
      architecture: [
        'Feature-scoped component architecture (`home/`, `works/`, `case-study/`, `about/`, `contact/`, `common/`).',
        'Strictly typed data layer (`src/data/profile.ts`, `projects.ts`, `experience.ts`, `skills.ts`) decoupled from presentation.',
        'Lightweight client-side routing utility (`src/utils/routing.ts`) and resilient `ErrorBoundary` + `NotFoundView`.',
        'Fast static edge deployment via Cloudflare Workers (`_headers` security/caching rules).',
      ],
      keyFeatures: [
        'Curated featured works showcase and filterable multimedia gallery',
        'Interactive video modal viewer for reels and production previews',
        'Dedicated case study, about, and contact views with custom 404 handling',
        'Mobile-first responsive layout styled with Tailwind CSS v4',
        'Downloadable Content Creator CV integration',
      ],
      challenges: [
        {
          challenge: 'Presenting video-heavy creative work quickly without bogging down initial load.',
          resolution:
            'Kept video playback inside an on-demand `VideoModal` component and deployed static assets behind Cloudflare Workers caching headers.',
        },
        {
          challenge: 'Maintaining a clean visual separation from the Full-Stack Developer brand.',
          resolution:
            'Gave the multimedia portfolio its own domain, visual pacing, and dedicated component system while cross-linking it cleanly as a complementary project.',
        },
      ],
      outcome:
        'Live, fast-loading portfolio at `contentcreator.nauffal2005.workers.dev` demonstrating front-end engineering discipline alongside real multimedia storytelling.',
    },
  },
  {
    id: 'developer-portfolio',
    slug: 'developer-portfolio',
    title: 'Personal Developer Portfolio (nauffal.code;)',
    subtitle: 'Redesigned dual-audience engineering portfolio and full-stack inquiry platform.',
    category: 'flagship',
    ownership: 'Personal Project',
    year: '2024–2026',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS v4', 'Node.js', 'PostgreSQL'],
    filterTags: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    thumbnailUrl: '/src/assets/images/hero_workspace_desk_1797748073739.jpg',
    thumbnailAlt: 'Clean developer workstation representing the redesigned nauffal.code portfolio',
    accentColor: '#0a66c2',
    liveUrl: 'https://nauffal-code.pages.dev/',
    repoUrl: 'https://github.com/nauffal-code/nauffal-code',
    featured: true,
    sortOrder: 4,
    summary:
      'Complete audit and architectural redesign of nauffal.code; preserving the original logo, color palette, and typography while fixing broken routes, adding real case studies, a full Experience page, and validated inquiry APIs.',
    caseStudy: {
      overview:
        'What began as an early portfolio evolved through a comprehensive UX, accessibility, SEO, and engineering audit into a dual-audience platform built for both hiring teams and freelance clients.',
      problem:
        'The previous iteration had broken links (`/about`, `/work`, both wedding invitations), a maintenance stub on `/experience`, unloaded web fonts, casual copy, no server-side contact API, and beginner-only project highlights.',
      solution:
        'Preserved the recognizable `nauffal.code;` / `{n.code}` / `n;` logos, `#0a66c2` / `#2a2d3e` / `#2f855a` palette, and `Roboto Flex` + `Open Sans` typography inside a clean editorial system backed by validated API endpoints, a privacy-gated WhatsApp handoff, PostgreSQL/Drizzle schema blueprint, rebuilt wedding invitations, and a separated Sandbox.',
      role: 'Solo Product Designer & Full-Stack Developer — audit, information architecture, design system, React/TypeScript frontend, Express/Node APIs, SEO, and PostgreSQL schema.',
      architecture: [
        'Strict TypeScript domain types decoupled from pure filtering, validation (Zod), and game/tool logic.',
        'Server-side `/api/projects`, `/api/contact` (validation, honeypot, rate limiting, Resend-ready email), and privacy-gated `/api/contact/whatsapp` handoff.',
        'Normalized PostgreSQL schema blueprint (`db/schema.sql`, `db/README.md`) designed for seamless Next.js App Router + Vercel deployment.',
        'Dynamic `sitemap.xml`, `robots.txt`, Open Graph tags, and Schema.org `Person` JSON-LD.',
      ],
      keyFeatures: [
        'Brand-preserved responsive logo system (`lg`, `md`, `sm` light/dark variants)',
        'Full Experience, Education, Certifications, and downloadable CV page',
        'Engineering case studies clearly distinguishing Personal vs. Academic work',
        'Two rebuilt interactive Wedding Invitations and five playable Sandbox mini-apps',
        'Dual contact workflow with server-side validation and private phone handoff',
      ],
      challenges: [
        {
          challenge: 'Serving both recruiters and freelance clients without cluttering the interface.',
          resolution:
            'Balanced the Hero with dual clear CTAs, placed all 6 services cleanly on Home, and organized Projects into Flagship Case Studies, Wedding Invitations, and Sandbox.',
        },
        {
          challenge: 'Keeping the phone number off static public HTML while still allowing WhatsApp chat.',
          resolution:
            'Moved `WHATSAPP_NUMBER` strictly to server-side environment variables behind a `POST /api/contact/whatsapp` handoff route.',
        },
      ],
      outcome:
        'Eliminated every broken route and maintenance stub, restored authentic brand typography, and elevated the site into a credible, testable engineering showcase.',
    },
  },

  // Rebuilt Wedding Invitations (CV Projects — fixed both 404s!)
  {
    id: 'wedding-invitation-1',
    slug: 'wedding-invitation-1',
    title: 'Wedding Invitation I — Botanical Minimalist',
    subtitle: 'Mobile-first interactive digital wedding invitation with live countdown and RSVP.',
    category: 'invitation',
    ownership: 'Personal Project',
    year: '2024–2026',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
    filterTags: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    thumbnailUrl: '/src/assets/images/project_wedding_editorial_1797748075290.jpg',
    thumbnailAlt: 'Minimalist ivory wedding stationery sealed with a muted sage wax stamp and eucalyptus sprig',
    accentColor: '#2f855a',
    internalRoute: '/invitations/1',
    repoUrl: 'https://github.com/nauffal-rizky/Wedding-Invitation-Designs',
    featured: false,
    sortOrder: 5,
    summary:
      'Rebuilt from the original HTML/CSS/JS invite into a fast, serene digital invitation featuring an animated opening cover, live event countdown, ceremony & reception schedule, gift copy cards, and interactive RSVP guestbook.',
    caseStudy: {
      overview:
        'Originally built as a handcrafted vanilla HTML/CSS/JS invitation, this rebuilt edition eliminates the previous 404 route and upgrades layout polish, accessibility, and interactive state.',
      problem:
        'The previous portfolio link for Wedding Invitation 1 pointed to a non-existent Next.js route, leaving visitors with a 404 error.',
      solution:
        'Rebuilt the invitation directly inside the app with serene ivory/sage botanical typography (`EB Garamond`), personalized guest greeting query support, live countdown, copy-to-clipboard gift details, and localStorage-persisted RSVP wishes.',
      role: 'Solo Front-End Developer — responsive design, typography, countdown logic, and interactive RSVP state.',
      architecture: [
        'Mobile-first editorial card flow optimized for WhatsApp/mobile share links.',
        'Real-time countdown timer calculated against an upcoming configurable event date.',
        'Interactive RSVP & wishes form persisted client-side in `localStorage`.',
      ],
      keyFeatures: [
        'Opening invitation cover with smooth reveal',
        'Live days / hours / minutes / seconds countdown',
        'Akad & Reception schedule with venue details',
        'One-click copy for digital gift account number',
        'Interactive RSVP attendance toggle and guestbook wishes',
      ],
      challenges: [
        {
          challenge: 'Achieving printed-stationery elegance that stays crisp on small mobile screens.',
          resolution:
            'Paired `EB Garamond` display names with clean `Open Sans` metadata, generous padding, and calm muted sage-green borders.',
        },
      ],
      outcome:
        'Fully restored live interactive demo accessible directly from `/invitations/1` with zero broken links.',
    },
  },
  {
    id: 'wedding-invitation-2',
    slug: 'wedding-invitation-2',
    title: 'Wedding Invitation II — Modern Editorial',
    subtitle: 'Architectural dark-accent digital wedding invite with interactive schedule and RSVP.',
    category: 'invitation',
    ownership: 'Personal Project',
    year: '2024–2026',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
    filterTags: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    thumbnailUrl: '/src/assets/images/project_wedding_editorial_1797748075290.jpg',
    thumbnailAlt: 'Modern wedding invitation stationery layout in soft natural light',
    accentColor: '#2a2d3e',
    internalRoute: '/invitations/2',
    repoUrl: 'https://github.com/nauffal-rizky/Wedding-Invitation-Designs',
    featured: false,
    sortOrder: 6,
    summary:
      'Second rebuilt invitation concept offering a modern slate-navy editorial aesthetic, split couple story cards, live event timer, dress-code swatches, interactive RSVP, and instant guest wish feed.',
    caseStudy: {
      overview:
        'Created as the modern, higher-contrast sibling to Invitation I, restoring the previously broken `/project/wedInv_2/wedInv_2` route with refined layout architecture and zero dependencies bloat.',
      problem:
        'Couples often want a contemporary architectural layout that feels distinct from floral-only templates while remaining effortless to RSVP from a phone.',
      solution:
        'Designed a slate-navy and crisp white editorial invitation featuring timeline milestones, dress-code guidance, live countdown, copyable gift details, and an instant RSVP wish wall.',
      role: 'Solo Front-End Developer — visual system, responsive grid, interactive controls, and persistence.',
      architecture: [
        'Reuses clean RSVP state helpers while delivering a completely distinct visual tone and layout rhythm.',
        'Responsive desktop 2-column split collapsing smoothly into a single mobile reading column.',
      ],
      keyFeatures: [
        'High-contrast slate-navy editorial hero and couple timeline',
        'Live event countdown and calendar-ready schedule details',
        'Dress-code palette guide and venue copy shortcut',
        'Validated RSVP attendance form with live guestbook feed',
      ],
      challenges: [
        {
          challenge: 'Keeping both rebuilt invitations clearly distinct without duplicating heavy code.',
          resolution:
            'Shared core countdown and RSVP persistence utilities while tailoring dedicated botanical vs. editorial presentation layouts.',
        },
      ],
      outcome:
        'Restored live demo at `/invitations/2`, completing 100% of the CV wedding invitation showcases.',
    },
  },

  // Sandbox / Experiments (5 working interactive demos)
  {
    id: 'sandbox-tictactoe',
    slug: 'tictactoe',
    title: 'Tic Tac Toe',
    subtitle: 'Classic 3×3 game with local 2-player and smart CPU modes.',
    category: 'sandbox',
    ownership: 'Personal Project',
    year: '2023',
    stack: ['HTML', 'CSS', 'JavaScript'],
    filterTags: ['JavaScript', 'React', 'TypeScript'],
    thumbnailAlt: 'Tic Tac Toe interactive web game',
    accentColor: '#0a66c2',
    internalRoute: '/sandbox/tictactoe',
    repoUrl: 'https://github.com/nauffal-rizky/Tic-tac-toe',
    featured: false,
    sortOrder: 7,
    summary: 'Playable 3×3 board game with turn tracking, win-line highlighting, scoreboard, and optional CPU opponent.',
    caseStudy: {
      overview: 'An interactive browser game exploring game-state modeling, win-condition detection, and clean responsive grids.',
      problem: 'Practicing pure state transitions and UI synchronization without relying on heavy game libraries.',
      solution: 'Decoupled win/draw detection and CPU move logic into pure TypeScript functions rendered through accessible buttons.',
      role: 'Solo Developer',
      architecture: ['Pure winner & minimax-inspired CPU helper (`sandboxLogic.ts`)', 'Keyboard-accessible grid cells'],
      keyFeatures: ['2-Player local & CPU modes', 'Winning line highlight', 'Persistent round scoreboard'],
      challenges: [{ challenge: 'Avoiding unfair or stale turn transitions on restart.', resolution: 'Resetting board and winner state atomically in one handler.' }],
      outcome: 'Fast, responsive experiment preserved in the Sandbox section.',
    },
  },
  {
    id: 'sandbox-snake',
    slug: 'snake',
    title: 'Snake Game',
    subtitle: 'Retro grid Snake with keyboard + mobile touch controls and best score.',
    category: 'sandbox',
    ownership: 'Personal Project',
    year: '2023',
    stack: ['HTML', 'CSS', 'JavaScript'],
    filterTags: ['JavaScript', 'React', 'TypeScript'],
    thumbnailAlt: 'Snake Game interactive browser experiment',
    accentColor: '#2f855a',
    internalRoute: '/sandbox/snake',
    repoUrl: 'https://github.com/nauffal-rizky/Snake',
    featured: false,
    sortOrder: 8,
    summary: 'Grid-based arcade Snake with speed tiers, pause/resume, mobile directional controls, and localStorage high score.',
    caseStudy: {
      overview: 'Built to practice game loops, collision detection, keyboard direction queuing, and mobile touch ergonomics.',
      problem: 'Preventing accidental 180-degree self-reversal when pressing keys rapidly.',
      solution: 'Validated incoming directions against the current velocity vector inside pure movement logic.',
      role: 'Solo Developer',
      architecture: ['Pure grid tick & collision math', 'Fixed-interval loop with pause state', '`localStorage` high score persistence'],
      keyFeatures: ['Arrow/WASD + touch D-pad', 'Pause & speed selection', 'Best score tracking'],
      challenges: [{ challenge: 'Keeping play comfortable on phones without physical arrow keys.', resolution: 'Added accessible directional buttons beneath the board.' }],
      outcome: 'Smooth, replayable browser experiment.',
    },
  },
  {
    id: 'sandbox-memory',
    slug: 'memory',
    title: 'Memory Card Game',
    subtitle: 'Flip-and-match card game with move counter and timer.',
    category: 'sandbox',
    ownership: 'Personal Project',
    year: '2023',
    stack: ['HTML', 'CSS', 'JavaScript'],
    filterTags: ['JavaScript', 'React', 'TypeScript'],
    thumbnailAlt: 'Memory Card Game interactive experiment',
    accentColor: '#2a2d3e',
    internalRoute: '/sandbox/memory',
    repoUrl: 'https://github.com/nauffal-rizky/MemoryGame',
    featured: false,
    sortOrder: 9,
    summary: 'Concentration card game tracking moves, elapsed time, and matched pairs with crisp flip feedback.',
    caseStudy: {
      overview: 'Interactive matching game exploring shuffle algorithms, locked-input animation timing, and victory feedback.',
      problem: 'Preventing players from flipping a third card while two mismatched cards are briefly shown.',
      solution: 'Introduced an explicit resolving lock guard cleared safely after the mismatch delay.',
      role: 'Solo Developer',
      architecture: ['Fisher-Yates deck shuffler', 'Match checker & timer state'],
      keyFeatures: ['4×4 icon pairs grid', 'Move & time tracking', 'Instant reshuffle & best moves'],
      challenges: [{ challenge: 'Preventing duplicate rapid clicks from counting as a match.', resolution: 'Disabled clicking already-flipped or matched cards.' }],
      outcome: 'Snappy, accessible browser memory challenge.',
    },
  },
  {
    id: 'sandbox-color-flipper',
    slug: 'color-flipper',
    title: 'Color Flipper',
    subtitle: 'Palette generator with Hex, RGB, and WCAG contrast ratio readout.',
    category: 'sandbox',
    ownership: 'Personal Project',
    year: '2023',
    stack: ['HTML', 'CSS', 'JavaScript'],
    filterTags: ['JavaScript', 'React', 'TypeScript'],
    thumbnailAlt: 'Color Flipper utility experiment',
    accentColor: '#0a66c2',
    internalRoute: '/sandbox/color-flipper',
    repoUrl: 'https://github.com/nauffal-rizky?tab=repositories',
    featured: false,
    sortOrder: 10,
    summary: 'Upgraded utility that generates random hex/RGB colors, checks WCAG AA contrast against white & dark ink, and copies codes in one click.',
    caseStudy: {
      overview: 'Upgraded from a simple random-color button into a genuinely handy front-end utility with contrast checking.',
      problem: 'Random background colors are fun, but engineers need to know whether text stays legible on them.',
      solution: 'Added exact relative-luminance WCAG contrast ratio calculations and quick history swatches.',
      role: 'Solo Developer',
      architecture: ['Pure luminance/contrast math (`sandboxLogic.ts`)', 'Clipboard copy helper with feedback'],
      keyFeatures: ['Hex & RGB generator', 'Live WCAG contrast ratio vs. light/dark ink', 'Recent color history & one-click copy'],
      challenges: [{ challenge: 'Keeping UI text readable regardless of generated color.', resolution: 'Dynamically switched preview ink using real luminance thresholds.' }],
      outcome: 'A practical miniature design utility.',
    },
  },
  {
    id: 'sandbox-grocery-bud',
    slug: 'grocery-bud',
    title: 'Grocery Bud',
    subtitle: 'Clean CRUD shopping list with edit, toggle, delete, and local persistence.',
    category: 'sandbox',
    ownership: 'Personal Project',
    year: '2023',
    stack: ['HTML', 'CSS', 'JavaScript'],
    filterTags: ['JavaScript', 'React', 'TypeScript'],
    thumbnailAlt: 'Grocery Bud CRUD list experiment',
    accentColor: '#2f855a',
    internalRoute: '/sandbox/grocery-bud',
    repoUrl: 'https://github.com/nauffal-rizky?tab=repositories',
    featured: false,
    sortOrder: 11,
    summary: 'Minimal CRUD task/grocery tracker supporting add, inline edit, completion toggle, clear completed, and persistent browser storage.',
    caseStudy: {
      overview: 'A focused CRUD exercise modeling create, update, toggle, filter, and delete flows with inline feedback messages.',
      problem: 'Keeping local list edits predictable without losing state on refresh.',
      solution: 'Centralized list mutations in pure reducer functions synced to `localStorage`.',
      role: 'Solo Developer',
      architecture: ['Pure CRUD helpers (`sandboxLogic.ts`)', 'Accessible inline edit & clear actions'],
      keyFeatures: ['Add, edit, check off, and remove items', 'Active / completed count summary', 'Persistent `localStorage` state'],
      challenges: [{ challenge: 'Handling empty or duplicate edits cleanly.', resolution: 'Trimmed input validation with inline status feedback.' }],
      outcome: 'Reliable, crisp client-side CRUD demo.',
    },
  },
];

export const STACK_FILTER_OPTIONS = [
  'All',
  'React',
  'Next.js',
  'TypeScript',
  'Python',
  'Django',
  'MySQL',
  'Node.js',
  'PostgreSQL',
  'Tailwind CSS',
  'JavaScript',
] as const;
