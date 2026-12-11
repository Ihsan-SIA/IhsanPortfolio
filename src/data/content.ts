import type { TechKey } from './tech'

export const PROFILE = {
  name: 'Ihsan-Ahmad Olamide Sodeko',
  shortName: 'Ihsan Sodeko',
  role: 'Full-Stack Software Engineer',
  positioning: 'Full-Stack Software Engineer | Backend Engineering | Enterprise Applications',
  location: 'Lagos, Nigeria',
  email: 'ihsan.ahmadsodeko@gmail.com',
  github: 'https://github.com/Ihsan-SIA/',
  githubUser: 'Ihsan-SIA',
  linkedin: 'https://www.linkedin.com/in/ihsan-ahmad-sodeko-771775169/',
  site: 'https://ihsan-portfolio-eight.vercel.app/',
  cv: 'https://drive.google.com/file/d/1WcwxLUTGVdRPHsIuRa-kPu0tUey04Wwm/view?usp=sharing',
}

export const NAV = [
  { id: 'top', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Works' },
  { id: 'contact', label: 'Contact' },
]

export const ABOUT_PARAGRAPHS = [
  'I am a software engineer based in Lagos, with C# and .NET as my strongest foundation. I build full-stack applications, but most of my time goes into the backend: modelling the domain, designing the database, and writing the business logic that an organisation actually depends on.',
  "I've built various PROJECTS, such as a production enterprise platform for a large agricultural operation, where I own the architecture, the API, the data layer, the automation, and the deployment pipeline. Before that I led teams on community platforms built on C#/.NET and MySQL, and supervised engineering delivery on a nationwide application.",
  'I came into software with a First-Class B.Sc. in Marine Biology from the University of Lagos (CGPA 4.73/5.0). Research taught me to be rigorous with data and patient with problems that do not resolve on the first attempt. Years of youth and student leadership taught me how to coordinate people, which is most of what technical leadership is.',
]

export const ABOUT_FOCUS = [
  { title: 'Backend and architecture', body: 'Layered ASP.NET Core services, clear domain boundaries, and APIs that stay maintainable as requirements grow.' },
  { title: 'Data and databases', body: 'Relational modelling, Entity Framework Core, and a live SQL Server to PostgreSQL migration.' },
  { title: 'Business process automation', body: 'Background workers, document generation, and spreadsheet imports that replace repetitive manual work.' },
  { title: 'Technical leadership', body: 'Leading teams of up to ten, reviewing code, and mentoring new trainees.' },
]

export const HOBBIES = ['Video editing', 'Photography', 'Photo editing', 'Swimming', 'Cycling', 'Gaming', 'Football']

export const EDUCATION = {
  degree: 'B.Sc. Marine Biology, First Class Honours',
  school: 'University of Lagos · 2018 – 2024',
  grade: 'CGPA 4.73 / 5.0',
  also: [
    'MGQS Research Lab & IT Center, Software Engineering · 2024 – 2025',
    'National Youth Service Corps (NYSC), Ibadan · 2025 – 2026',
  ],
}

export type Category = 'Enterprise' | 'Full-Stack' | 'Team Leadership' | 'Frontend'
export const CATEGORIES: ('All' | Category)[] = ['All', 'Enterprise', 'Full-Stack', 'Team Leadership', 'Frontend']

export interface Project {
  id: string
  title: string
  year?: string
  category: Category
  role: string
  summary: string
  details: string[]
  highlights: string[]
  tech: TechKey[]
  images?: { src: string; alt: string }[]
  links?: { label: string; href: string }[]
  tier: 'flagship' | 'major' | 'supporting'
}

export const PROJECTS: Project[] = [
  {
    id: 'enterprise-platform',
    title: 'Enterprise Livestock & Workforce Operations Platform',
    category: 'Enterprise',
    role: 'Architecture, backend, integration, database, automation and deployment',
    summary:
      'A production-grade enterprise management platform for a large-scale agricultural enterprise, digitising livestock reporting, workforce administration, inventory, assets and organisational workflows across multiple operational sites.',
    details: [],
    highlights: [
      'Four-project layered backend: API, Application, Domain, Infrastructure',
      'Role-based permissions with scope restrictions by site, department and unit',
      'Background workers, PDF generation, Excel import, audit logging and outbox email',
      'SQL Server to PostgreSQL migration; Docker and GitHub Actions delivery',
    ],
    tech: ['csharp', 'dotnet', 'aspnetcore', 'efcore', 'react', 'typescript', 'tailwind', 'postgres', 'supabase', 'docker', 'actions', 'vercel', 'render'],
    tier: 'flagship',
  },
  {
    id: 'child-dedication',
    title: 'Child Dedication / E-Learning Portal',
    year: '2025',
    category: 'Team Leadership',
    role: 'Team Lead',
    summary:
      'A web-based child dedication administration and e-learning platform built with C# and MySQL, designed to reach over 60,000 users across Nigeria.',
    details: [
      'Led a team of 10 engineers, coordinating planning, backend architecture, database modelling and feature development.',
      'Contributed directly to the backend architecture and the relational data model.',
    ],
    highlights: ['Child dedication administration + e-learning', 'Team of 10', 'Designed for 60,000+ users across Nigeria'],
    tech: ['csharp', 'dotnet', 'mysql'],
    tier: 'major',
  },
  {
    id: 'marriage-platform',
    title: 'Marriage Application and Management Platform',
    year: '2026',
    category: 'Team Leadership',
    role: 'Project Supervisor',
    summary: 'A marriage application and management platform for a certified marriage institution, designed to serve over 60,000 prospective users nationwide.',
    details: [
      'Supervised engineering activities, reviewing daily work and progress.',
      'Conducted code reviews and gave technical recommendations.',
      'Coordinated progress reporting and delivery quality.',
    ],
    highlights: ['Designed for 60,000+ prospective users', 'Code review and technical direction', 'Delivery quality and reporting'],
    tech: ['csharp', 'dotnet'],
    tier: 'major',
  },
  {
    id: 'employee-management',
    title: 'Employee Management System',
    category: 'Full-Stack',
    role: 'Developer',
    summary:
      'A full-stack employee and department management application with relational data modelling, CRUD workflows and structured records.',
    details: [
      'Built with ASP.NET MVC, Entity Framework Core and SQL Server, with a Bootstrap and Tailwind CSS interface.',
      'Covers employee records, department administration and the relationships between them, including create, update, list and detail workflows.',
    ],
    highlights: ['Relational modelling', 'Employee and department workflows', 'ASP.NET MVC + EF Core'],
    tech: ['csharp', 'aspnetmvc', 'efcore', 'sqlserver', 'bootstrap', 'tailwind'],
    images: [
      { src: '/images/projects/frontpage.webp', alt: 'Employee Management System front page' },
      { src: '/images/projects/employee.webp', alt: 'Employee list page' },
      { src: '/images/projects/employeedetail.webp', alt: 'Employee detail page' },
      { src: '/images/projects/createemployee.webp', alt: 'Create employee form' },
      { src: '/images/projects/updateemployee.webp', alt: 'Update employee form' },
      { src: '/images/projects/dept.webp', alt: 'Department list page' },
      { src: '/images/projects/createdept.webp', alt: 'Create department form' },
    ],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/Ihsan-SIA/EmployeeAppReloaded/' }],
    tier: 'major',
  },
  {
    id: 'zyrahr',
    title: 'ZyraHR',
    year: '2025',
    category: 'Full-Stack',
    role: 'Collaborator: product development, planning and presentation',
    summary: 'A Human Resource Management platform built as a capstone project during my SAIL traineeship and certified industry-ready. I contributed to product development, planning and presentation.',
    details: ['Developed in collaboration with fellow trainees. A live demo is available.'],
    highlights: ['HR management platform', 'Product planning', 'Live demo'],
    tech: [],
    links: [{ label: 'Open demo', href: 'https://zyrahr.netlify.app/demo' }],
    tier: 'major',
  },
  {
    id: 'fuel-tracker',
    title: 'Fuel Station Availability Tracker',
    year: '2025',
    category: 'Full-Stack',
    role: 'Developer (hackathon prototype)',
    summary: 'A hackathon prototype for tracking fuel station availability and status across Lagos, addressing the information gap motorists face when looking for accessible fuel stations.',
    details: ['Implemented the backend functionality and built a lightweight web interface with HTML, CSS and JavaScript to present station information clearly.'],
    highlights: ['Hackathon prototype', 'Lagos-focused problem', 'Backend plus lightweight web UI'],
    tech: ['node', 'javascript', 'html', 'css'],
    tier: 'major',
  },
  {
    id: 'piggyvest',
    title: 'PiggyVest Landing Page',
    category: 'Frontend',
    role: 'Developer',
    summary: 'A responsive recreation of the PiggyVest landing page in HTML and CSS.',
    details: [],
    highlights: [],
    tech: ['html', 'css'],
    images: [{ src: '/images/projects/piggy.webp', alt: 'PiggyVest landing page recreation' }],
    links: [{ label: 'Live project', href: 'https://ihsan-sia.github.io/IhsanVest/' }],
    tier: 'supporting',
  },
  {
    id: 'meta-about',
    title: 'Meta About Page',
    category: 'Frontend',
    role: 'Developer',
    summary: 'A layout and typography study recreating the Meta About page.',
    details: [],
    highlights: [],
    tech: ['html', 'css'],
    images: [{ src: '/images/projects/meta.webp', alt: 'Meta about page recreation' }],
    links: [{ label: 'Live project', href: 'https://ihsan-sia.github.io/AboutMeta/' }],
    tier: 'supporting',
  },
  {
    id: 'moove',
    title: 'Moove Website Concept',
    category: 'Frontend',
    role: 'Developer',
    summary: 'A concept recreation of the Moove website focused on responsive layout and visual accuracy.',
    details: [],
    highlights: [],
    tech: ['html', 'css'],
    images: [{ src: '/images/projects/moove.webp', alt: 'Moove website concept' }],
    links: [{ label: 'Live project', href: 'https://ihsan-sia.github.io/IhsanMoove/' }],
    tier: 'supporting',
  },
]

export interface Role {
  org: string
  title: string
  period: string
  kind: 'Employment' | 'Training' | 'Leadership'
  points: string[]
}

export const EXPERIENCE: Role[] = [
  {
    kind: 'Employment',
    org: 'Profundis Farms Nigeria Limited · Lekki, Lagos',
    title: 'Software Development & Systems Support',
    period: 'February 2026 – Present',
    points: [
      'Develop an internal farm management system with C#/.NET, ASP.NET Core Web API, Entity Framework Core and JavaScript to digitise farm operations, centralise business data and streamline operational reporting.',
      'Built and maintain Google Apps Script automations that connect daily, weekly and monthly schedules with Google Calendar and spreadsheet records.',
      'Analyse operational and livestock reports, using AI tools, to support management reporting and decision-making.',
      'Coordinate office infrastructure, equipment and facilities maintenance.',
    ],
  },
  {
    kind: 'Employment',
    org: 'MGQS Research Lab & IT Center · Ojokoro, Lagos',
    title: 'Software Developer (C#/.NET)',
    period: 'September 2024 – January 2026',
    points: [
      'Progressed from a year of structured software development training into active project development and delivery of database-driven web applications with C#, ASP.NET MVC, Web APIs, SQL Server, MySQL and frontend technologies.',
      'Designed and built an Employee Management Application with ASP.NET MVC, SQL Server, Bootstrap and Tailwind CSS.',
      'Led a team of engineers on a Child Dedication and E-Learning Portal: technical planning, backend architecture, database modelling and feature development, for a solution designed to serve over 60,000 users across Nigeria.',
      'Supervised development of a Marriage Application and Management Platform for a certified marriage institution, reviewing daily work and progress and coordinating quality, for a platform targeting over 60,000 prospective users.',
      'Contributed to technical planning, project supervision and code, and trained and mentored incoming software development trainees.',
    ],
  },
  {
    kind: 'Training',
    org: 'Senator Abiru Innovation Lab (SAIL) · Ikorodu, Lagos',
    title: 'Graduate Trainee, Software Development',
    period: 'March 2025 – August 2025',
    points: [
      'Trained in frontend development (HTML, CSS, Tailwind CSS, React.js) and backend development with Node.js.',
      'Collaborated with other developers on web applications, APIs and ZyraHR, a human resource management platform built as a capstone project and certified industry-ready.',
      'Worked on real-world project simulations, presentations and team delivery.',
    ],
  },
]

export const LEADERSHIP: Role[] = [
  { kind: 'Leadership', org: 'National Youth Council of Nigeria (NYCN)', title: 'Coordinator, Somolu Branch', period: 'June 2024 – Present', points: [] },
  { kind: 'Leadership', org: 'AMSA Lagos Chapter', title: 'President', period: 'December 2022 – October 2024', points: [] },
  { kind: 'Leadership', org: 'UNILAG Faculty of Science Students’ Association (ULSSA)', title: 'Vice President', period: 'December 2023 – August 2024', points: [] },
  { kind: 'Leadership', org: 'Lagos State Ministry of Youth & Social Development', title: 'Youth Ambassador', period: 'August 2021 – September 2022', points: [] },
]

export const RECOGNITION = [
  'ULSSA Exco of the Year and Scholar of the Year, 2023/2024',
  'ULSSA Junior of the Year, 2022/2023',
  'MKA-Lagos Academic Excellence Award, 2021',
  'Standard Chartered Bank & Fate Foundation Aspiring Entrepreneurs Program, 2022',
  'Participant, Access Bank Lagos City Marathon (2019, 2021, 2022, 2023)',
]

export const SKILLS: { group: string; items: TechKey[] }[] = [
  { group: 'Backend and Programming', items: ['csharp', 'dotnet', 'aspnetcore', 'aspnetmvc', 'efcore', 'node'] },
  { group: 'Frontend', items: ['react', 'typescript', 'javascript', 'html', 'css', 'bootstrap', 'tailwind'] },
  { group: 'Databases', items: ['sqlserver', 'postgres', 'mysql'] },
  { group: 'Tools and Infrastructure', items: ['git', 'github', 'docker', 'actions', 'supabase', 'vercel', 'render', 'serilog', 'questpdf', 'closedxml', 'appsscript'] },
]

export const TESTIMONIALS = [
  {
    name: 'Idris Zafrullah',
    role: 'Senior Software Engineer',
    avatar: '/images/avatars/user-02.webp',
    quote:
      'Ihsan’s backend engineering skills are exceptional. His ability to structure clean, maintainable code in C# and design scalable databases sets him apart. I’ve watched him lead complex projects with confidence and deliver results that are both efficient and reliable.',
  },
  {
    name: 'Sodeko Amatul Quddus',
    role: 'UI/UX Designer & Customer Service Expert',
    avatar: '/images/avatars/user-03.webp',
    quote:
      'Working with Ihsan has been a delight. He is not only technically skilled but also communicates effectively across teams. His openness to feedback and strong collaboration skills make him an excellent teammate in both design and development contexts.',
  },
  {
    name: 'Saula Sherifdeen',
    role: 'Senior Software Engineer',
    avatar: '/images/avatars/user-01.webp',
    quote:
      'Ihsan demonstrates remarkable problem-solving skills. Whether tackling complex backend logic or mentoring peers, he consistently approaches challenges with clarity and professionalism. His leadership on the Child Dedication Portal project is proof of his capability to manage large-scale systems.',
  },
  {
    name: 'Bushrah-Sodiq Moshood',
    role: 'Associate, KPMG Nigeria',
    avatar: '/images/avatars/user-06.webp',
    quote:
      'What strikes me most about Ihsan is his adaptability. He combines technical excellence with strong emotional intelligence, making him effective in both individual and team settings. He’s the type of engineer who doesn’t just solve problems — he adds lasting value to every project.',
  },
]

/* ------------------------------------------------------------------ */
/* Flagship case study. Everything here is deliberately generic: no     */
/* client name, product name, identifiers, data or metrics.              */
/* ------------------------------------------------------------------ */
export const CASE_STUDY = {
  title: 'Enterprise Livestock & Workforce Operations Platform',
  tagline: 'A production-grade enterprise management platform for a large-scale agricultural enterprise.',
  overview:
    'A full-stack platform that digitises and centralises agricultural operations, workforce administration, livestock reporting, inventory, assets and organisational workflows across multiple operational sites. I have been responsible for the architecture, backend engineering, frontend integration, database management, business logic, automation, data processing and deployment.',
  facts: [
    { label: 'Type', value: 'Production enterprise platform' },
    { label: 'My role', value: 'Architecture, backend, integration, data, deployment' },
    { label: 'Scope', value: 'Multiple operational sites' },
    { label: 'Backend', value: 'C# · .NET 8 · ASP.NET Core Web API' },
  ],
  problem: [
    'A large agricultural enterprise runs many sites, each with its own livestock records, workforce administration, inventory and assets. The organisation needed one consistent system of record rather than separate processes at each location.',
    'The system had to respect the organisation’s structure: who may see or change data depends on their role and on the site, department and operational unit they belong to. It also had to handle time-sensitive compliance records, standardised documents and large spreadsheet-based data entry without manual rework.',
  ],
  role: [
    'Designed the overall system architecture and the layered backend.',
    'Built the API, the business logic and the data access layer.',
    'Integrated the React and TypeScript frontend with the API.',
    'Owned the database, including the migration from SQL Server to PostgreSQL.',
    'Built the automation, document generation, import and notification features.',
    'Containerised the backend and set up the delivery workflow.',
  ],
  layers: [
    { name: 'API', body: 'ASP.NET Core Web API: request handling, authentication and authorisation entry points, and the REST contract used by the frontend.' },
    { name: 'Application', body: 'Use cases and business workflows: validation, orchestration, reporting logic and the rules that decide what a given user may do.' },
    { name: 'Domain', body: 'The core entities and rules of the business, kept free of delivery and storage concerns.' },
    { name: 'Infrastructure', body: 'Entity Framework Core and Npgsql data access, background services, PDF and Excel tooling, email outbox, logging and integrations.' },
  ],
  decisions: [
    {
      title: 'A layered backend with four projects',
      body: 'API, Application, Domain and Infrastructure are separate projects. Business rules live in Application and Domain, so changing a database provider or a delivery mechanism does not rewrite them. That separation also made the later database migration a contained piece of work.',
    },
    {
      title: 'Scope-based access on top of roles',
      body: 'Roles alone cannot express “this person manages this site”. Permissions are combined with scope restrictions across sites, departments and operational units, so access follows the organisation’s real structure.',
    },
    {
      title: 'Background workers for time-sensitive records',
      body: 'Hosted .NET BackgroundService workers watch compliance records and update their status automatically when the business conditions are met, instead of relying on someone remembering to do it.',
    },
    {
      title: 'An outbox for email',
      body: 'Email is written to an outbox and sent by a background process. Sending is decoupled from the request that triggered it, and external email delivery problems do not break the user’s action.',
    },
    {
      title: 'Audit by default, at the data layer',
      body: 'Audit logging, entity lifecycle tracking and activity monitoring are implemented with database interceptors, so records are captured consistently rather than depending on each feature remembering to log.',
    },
  ],
  challenges: [
    {
      title: 'Moving a live database engine',
      problem: 'The application ran on Microsoft SQL Server and needed to move to PostgreSQL on managed infrastructure.',
      solution:
        'I used Entity Framework Core with Npgsql for the new provider and wrote custom data-transfer tooling to move the data. Supabase now provides the managed PostgreSQL service.',
    },
    {
      title: 'Bulk data without bad data',
      problem: 'Employee onboarding and livestock reporting involve large spreadsheets, where a single bad row can corrupt a batch or be impossible to find.',
      solution:
        'Excel imports using ClosedXML validate every row, report errors against the row they came from, and process the valid data in bulk.',
    },
    {
      title: 'Consistent documents from relational data',
      problem: 'Employee biodata and guarantor undertaking documents need to look the same every time and come straight from the records.',
      solution: 'QuestPDF generates the documents directly from relational database records, so there is a single source of truth and no retyping.',
    },
    {
      title: 'Reporting across many locations',
      problem: 'Livestock reporting spans multiple sites and must avoid duplicate records while supporting filtering and analytics.',
      solution: 'Validation and duplicate prevention are enforced in the business layer, with filtering, performance analytics and bulk operations built on top.',
    },
  ],
  capabilities: [
    'Authentication, role-based permissions and site, department and unit scoping',
    'Livestock operations: records, production data, performance analytics, filtering and bulk operations',
    'Workforce administration and employee onboarding',
    'Inventory and asset management',
    'Automatic status updates for time-sensitive compliance records',
    'Employee biodata and guarantor undertaking PDF generation',
    'Excel import with row-level validation and error reporting',
    'Audit logging, entity lifecycle tracking and activity monitoring',
    'Outbox-based email and notification services',
  ],
  stack: [
    { group: 'Frontend', items: ['react', 'typescript', 'tailwind', 'vercel'] as TechKey[] },
    { group: 'Backend', items: ['csharp', 'dotnet', 'aspnetcore', 'efcore', 'rest', 'render'] as TechKey[] },
    { group: 'Data and infrastructure', items: ['postgres', 'supabase', 'sqlserver', 'docker', 'actions'] as TechKey[] },
    { group: 'Libraries and services', items: ['questpdf', 'closedxml', 'serilog', 'bgservice', 'npgsql'] as TechKey[] },
  ],
  deployment: [
    { label: 'Frontend', value: 'Vercel' },
    { label: 'Backend', value: 'Render (Docker container)' },
    { label: 'Database', value: 'Supabase PostgreSQL' },
    { label: 'CI/CD', value: 'GitHub Actions' },
  ],
  impact: [
    'One system of record for livestock, workforce, inventory and asset operations across sites.',
    'Access that reflects the organisation’s structure instead of an all-or-nothing model.',
    'Time-sensitive compliance statuses maintained automatically.',
    'Standardised documents generated straight from the data.',
    'Large spreadsheet submissions validated row by row, with errors reported clearly.',
    'An auditable trail of changes, and a repeatable build-and-deploy path.',
  ],
  confidentiality:
    'This case study is intentionally generic. Client identity, internal names, source code, real data and screenshots are not published. The interface illustrations are schematic wireframes with placeholder content.',
}
