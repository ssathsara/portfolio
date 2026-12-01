// All site text lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Sathsara Sammani Koralege',
  role: 'Full stack software developer',
  location: 'Colombo, Sri Lanka',
  intro:
    'I build the systems clinics, shops and sales teams run their day on: bookings, check-in, stock, billing and the integrations between them. Five years in, mostly with Laravel, Vue and React.',
  email: 'sathsarasammani@gmail.com',
  linkedin: 'https://linkedin.com/in/sathsara-sammani',
  github: 'https://github.com/ssathsara',
  cv: '/Sathsara-Sammani-Koralege-CV.pdf',
}

export type Project = {
  id: string
  name: string
  kind: string
  summary: string
  highlights: string[]
  flow: string[]
  stack: string[]
  repo: string
  image: { src: string; alt: string; width: number; height: number }
}

export const projects: Project[] = [
  {
    id: 'clinic',
    name: 'Clinic Manager',
    kind: 'Clinic management SaaS',
    summary:
      'A multi-tenant platform for cosmetic, dermatology and skin-care clinics in Sri Lanka, with a public booking page for patients.',
    highlights: [
      'Each clinic only sees its own data. Tenant scoping fails closed, so another clinic’s record returns a 404.',
      'Role-based permissions per clinic, plus an append-only audit log.',
      'Online booking with one-time passcode verification.',
    ],
    flow: ['Vue app', 'Laravel API', 'MySQL + Redis'],
    stack: ['Laravel 13', 'Vue 3', 'TypeScript', 'Tailwind CSS', 'Pinia', 'Docker'],
    repo: 'https://github.com/ssathsara/cosmetic_clinic',
    image: { src: '/projects/clinic.webp', alt: 'Clinic Manager booking page showing treatments and prices for a demo clinic', width: 1440, height: 900 },
  },
  {
    id: 'pos',
    name: 'Green Hut POS',
    kind: 'Offline desktop point of sale',
    summary:
      'A Windows app for small grocery shops that works with no internet, server or cloud account. Several tills can share one database over the shop network.',
    highlights: [
      'Barcode scanning, weighed items, mixed and credit payments, and thermal receipts.',
      'Full stock-movement ledger, cash register reconciliation and 20+ reports.',
      '65 unit and integration tests, plus end-to-end tests that drive the real app.',
    ],
    flow: ['Vue renderer', 'Validated IPC', 'Electron services', 'SQLite'],
    stack: ['Electron', 'Vue 3', 'TypeScript', 'Drizzle ORM', 'Vitest', 'Playwright'],
    repo: 'https://github.com/ssathsara/pos-green-hut',
    image: { src: '/projects/pos.webp', alt: 'Green Hut POS sale screen with a product grid and a two-item cart', width: 1440, height: 757 },
  },
  {
    id: 'docspace',
    name: 'DocSpace',
    kind: 'PDF editor and document workspace',
    summary:
      'Edit, sign, share and comment on PDFs in the browser, with one permission and version model behind every feature.',
    highlights: [
      'Editor with undo, autosave, conflict detection and restorable versions.',
      'Permanent redaction, verified in tests by text extraction and raw-byte search.',
      'Security tests cover cross-tenant access on every document endpoint.',
    ],
    flow: ['React SPA', 'Laravel API', 'Queue workers', 'MySQL'],
    stack: ['Laravel 12', 'React', 'TypeScript', 'PDF.js', 'Redis', 'Docker'],
    repo: 'https://github.com/ssathsara/pdf-editor',
    image: { src: '/projects/docspace.webp', alt: 'DocSpace editor with a sample agreement open', width: 1440, height: 900 },
  },
  {
    id: 'tuition',
    name: 'TuitionPro',
    kind: 'Tuition management and learning',
    summary:
      'Runs a tuition institute end to end: timetables, attendance, fees, online exams and lessons, with separate access for staff, students and parents.',
    highlights: [
      'Timed online exams with autosave, server-side deadlines and automatic marking.',
      'Measured on 1.25 million rows: 15,000 invoices generated in about 2 seconds.',
      'PayHere payment integration with signature-verified notifications.',
    ],
    flow: ['Vue app', 'Laravel API', 'Job queue', 'MySQL'],
    stack: ['Laravel 12', 'Vue 3', 'TypeScript', 'Pinia', 'Redis', 'Docker'],
    repo: 'https://github.com/ssathsara/tutionpro',
    image: { src: '/projects/tuition.webp', alt: 'TuitionPro dashboard showing attendance, fee collection and today’s classes', width: 1440, height: 900 },
  },
  {
    id: 'shopsphere',
    name: 'ShopSphere',
    kind: 'E-commerce platform',
    summary:
      'A storefront and a permission-aware admin portal on one REST API, covering products, stock, orders, coupons and reports.',
    highlights: [
      'Order placement is idempotent, so a repeated request does not create a second order.',
      'Guest and customer carts, with totals always calculated on the server.',
      'Payments sit behind a provider-agnostic interface, with a test gateway included.',
    ],
    flow: ['React SPA', 'REST API', 'Service layer', 'MySQL'],
    stack: ['Laravel 12', 'React 19', 'Tailwind CSS', 'Recharts', 'PHPUnit', 'Vitest'],
    repo: 'https://github.com/ssathsara/e-commerce',
    image: { src: '/projects/shopsphere.webp', alt: 'ShopSphere admin dashboard with revenue and order charts', width: 1440, height: 900 },
  },
]

export const jobs = [
  {
    title: 'Software Developer & Application Support Consultant',
    company: 'Toolii Pty Ltd, Australia',
    dates: 'Dec 2025 – Present',
    points: [
      'Lead development and monitoring of AI-powered healthcare products, including a medical booking voice bot and a document management system.',
      'Built a self-service kiosk and an appointment booking platform integrated with Best Practice software.',
      'Built backend systems for a medical robot that supports patient check-in and intake.',
      'Developed stock management with barcode scanning for clinical supplies.',
    ],
  },
  {
    title: 'Software Engineer, Full Stack',
    company: 'Elevex Technologies (Pvt) Ltd',
    dates: 'Jan 2025 – Jul 2025',
    points: [
      'Integrated ERP systems through APIs and middle databases, reducing manual data entry by 99%.',
      'Optimized database performance and reduced system downtime by 95%.',
      'Built SFA applications and the REST APIs behind their mobile clients.',
      'Mentored junior developers and reviewed code.',
    ],
  },
  {
    title: 'Software Developer',
    company: 'Ceylon Linux (Pvt) Ltd',
    dates: 'Aug 2022 – Dec 2024',
    points: [
      'Built SFA applications with Laravel, Vue, React, MySQL and MSSQL.',
      'Connected them to ERP systems with XML and CSV integrations.',
    ],
  },
  {
    title: 'Associate Software Engineer',
    company: 'Akvasoft (Pvt) Ltd',
    dates: 'Jan 2021 – Aug 2022',
    points: [
      'Automated data extraction and browser workflows with Python and Selenium.',
      'Built Flask applications and REST APIs, and optimized AngularJS and Spring Boot systems.',
    ],
  },
]

export const skills = [
  { label: 'Backend', items: 'PHP, Laravel, CodeIgniter, Python, Flask, Java, Spring Boot' },
  { label: 'Frontend', items: 'JavaScript, TypeScript, Vue.js, React, Tailwind CSS, Bootstrap, HTML, CSS' },
  { label: 'Databases', items: 'MySQL, MSSQL, PostgreSQL, Oracle' },
  { label: 'Tools', items: 'Git, GitHub, GitLab, Postman, Linux, Jira' },
  { label: 'Practices', items: 'REST APIs, MVC, OOP, unit testing, CI/CD, Agile' },
  { label: 'AI tools', items: 'Codex, Antigravity' },
]

export const background = [
  {
    heading: 'Education',
    entries: [
      {
        title: 'Bachelor of Information and Communication Technology (Hons)',
        detail: 'University of Ruhuna, 2017–2021. GPA 3.39',
      },
    ],
  },
  {
    heading: 'Publication',
    entries: [
      {
        title: 'Emerging Technology to Detect the Freshness of Fruits Using Carbon Dioxide, Oxygen and Humidity Sensors',
        detail: 'With Prof. P.K.S.C. Jayasingha, 2021',
      },
    ],
  },
  {
    heading: 'Certifications',
    entries: [
      { title: 'Business Management and Marketing (Foundation)', detail: 'International Business Studies Campus, 2024' },
      { title: 'Human Resource Management (Foundation)', detail: 'International Business Studies Campus, 2024' },
    ],
  },
  { heading: 'Languages', entries: [{ title: 'English', detail: 'B2 upper intermediate (IELTS)' }] },
]
