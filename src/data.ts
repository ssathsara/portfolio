// All site text lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Koralege Sathsara Sammani',
  role: 'Full Stack Software Developer',
  location: 'Matara, Sri Lanka',
  intro:
    'I have 5 years of experience building web applications with Laravel, Vue.js and React. I currently develop healthcare software for an Australian provider, including a patient check-in kiosk and a booking system integrated with Best Practice Premier that cut reception workload by 50%.',
  email: 'sathsarasammani@gmail.com',
  linkedin: 'https://linkedin.com/in/sathsara-sammani',
  github: 'https://github.com/ssathsara',
  cv: '/Sathsara_Sammani_Full_Stack_Developer_CV.pdf',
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
    company: 'TOOLII Pty Ltd, Australia (Remote)',
    dates: 'Dec 2025 – Present',
    points: [
      'Built a web-based medical appointment booking system for clinics, integrated with Best Practice Premier, a leading practice-management system in Australia, reducing reception workload by 50%.',
      'Built a self-service patient check-in kiosk (medical robot) for clinics, including the backend systems that automate patient check-in and intake.',
      'Developed a stock and inventory management system with barcode scanning for clinical supplies.',
      'Monitor and support AI-powered healthcare systems, including a medical appointment booking voice bot (VBOT) and a medical document management system, and redesigned their legacy UI to be modern and user-friendly.',
      'Troubleshoot and resolve complex technical and functional issues, keeping clinical and administrative applications highly available.',
    ],
  },
  {
    title: 'Software Engineer – Full Stack',
    company: 'Elevex Technologies (Pvt) Ltd (formerly Ceylon Linux), Sri Lanka',
    dates: 'Aug 2022 – Jul 2025',
    points: [
      'Designed and implemented scalable Sales Force Automation (SFA) applications that improved sales efficiency.',
      'Built and maintained RESTful APIs connecting mobile apps to backend services.',
      'Integrated SFA with ERP systems through APIs, a middle database, and XML/CSV data exchange, reducing manual data entry by 99%.',
      'Optimized database performance and resolved issues in existing systems, reducing downtime by 95%.',
      'Mentored junior developers and carried out code reviews to maintain coding best practices.',
    ],
  },
  {
    title: 'Associate Software Engineer',
    company: 'Akvasoft (Pvt) Ltd, Sri Lanka',
    dates: 'Jan 2021 – Aug 2022',
    points: [
      'Built and deployed Flask web applications and designed RESTful APIs for system integration.',
      'Automated web scraping, data extraction, and browser workflows with Python and Selenium.',
      'Improved the performance of systems built with AngularJS, Spring Boot, and Java.',
    ],
  },
]

export const skills = [
  { label: 'Languages', items: 'PHP, JavaScript, TypeScript, Python, Java' },
  { label: 'Frameworks', items: 'Laravel, CodeIgniter, Vue.js, React.js, Flask, Spring Boot' },
  { label: 'Frontend', items: 'HTML, CSS, Tailwind CSS, Bootstrap' },
  { label: 'Databases', items: 'MySQL, PostgreSQL, Oracle' },
  { label: 'Tools', items: 'Git, GitHub, GitLab, Jira, Postman, Insomnia' },
  { label: 'AI Tools', items: 'Claude, Codex, Antigravity' },
  { label: 'Practices', items: 'RESTful APIs, MVC, OOP, Agile, CI/CD, Unit Testing' },
]

export const background = [
  {
    heading: 'Education',
    entries: [
      {
        title: 'Bachelor of Information and Communication Technology (Hons)',
        detail: 'University of Ruhuna, Faculty of Technology, 2017 – 2021. GPA 3.39',
      },
    ],
  },
  {
    heading: 'Certifications',
    entries: [
      { title: 'Business Management and Marketing (Foundation Level)', detail: 'International Business Studies Campus, Sri Lanka, 2024' },
      { title: 'Human Resource Management (Foundation Level)', detail: 'International Business Studies Campus, Sri Lanka, 2024' },
    ],
  },
  {
    heading: 'Publication',
    entries: [
      {
        title: 'Emerging Technology to Detect the Freshness of Fruits Using Carbon Dioxide, Oxygen and Humidity Sensors',
        detail: 'Jayasingha, P.K.S.C., Sammani, K.S. (2021)',
      },
    ],
  },
  { heading: 'Languages', entries: [{ title: 'English', detail: 'B2 upper intermediate (IELTS)' }] },
]
