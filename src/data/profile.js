// ============================================================================
//  YOUR PORTFOLIO CONTENT — EVERYTHING EDITABLE LIVES IN THIS ONE FILE.
//  Content below is taken from your CV (Nov 2026). Edit freely.
// ============================================================================

export const profile = {
  name: 'Alex Mwera',
  initials: 'AM',
  role: 'Data & AI Engineer',
  // Extra strings cycled by the typing animation in the hero
  typedRoles: ['Data Engineer', 'AI Engineer', 'Cybersecurity Instructor', 'Software Developer'],

  // Optional short line under the typed roles in the hero ('' hides it)
  tagline: '',

  location: 'Nairobi, Kenya',
  phone: '+254 708 696 356',
  email: 'alexmwera1@gmail.com',

  // Photo: public/profile-photo.jpg (drop-in replaceable)
  photo: '/profile-photo.jpg',

  socials: {
    linkedin: 'https://www.linkedin.com/in/alex-mwera-222256y/',
    github: '', // set your GitHub URL here (e.g. https://github.com/alexmwera) to show it
    twitter: '', // leave empty to hide the X/Twitter icon
  },
  resumeUrl: '', // e.g. '/Alex-Mwera-CV.pdf' in public/ — leave empty to hide the CV button
}

// ---------------------------------------------------------------------------
// HERO — the home screen. Enterprise style: lead with the mission statement,
// the name rides as a professional byline (OPSWAT-style positioning).
// ---------------------------------------------------------------------------
export const hero = {
  eyebrow: 'Data & AI Engineer — Nairobi, Kenya',
  statement: 'Building the data foundations Africa\u2019s AI runs on.',
  subcopy:
    'Speech datasets, annotation pipelines and QA benchmarks for Afrocentric AI models — and the hands-on cybersecurity training that keeps the teams behind them sharp.',
  byline: 'Alex Mwera',
  roles: ['Data Engineer', 'AI Engineer', 'Cybersecurity Instructor', 'Software Developer'],
  orgsLabel: 'Experience across',
  orgs: ['Qhala', 'CyberPro Global', 'IWAZOLAB', 'Daystar DCAMD', 'KBC'],
  ctas: [
    { label: 'View My Work', href: '#portfolio', style: 'primary' },
    { label: 'Get in Touch', href: '#contact', style: 'outline' },
  ],
}

// ---------------------------------------------------------------------------
// ABOUT — bio, skill progress bars, compact credential list.
// ---------------------------------------------------------------------------
export const about = {
  eyebrow: 'About',
  title: 'Data & AI Engineer',
  // Small identity chips shown under the About heading
  roles: ['Data Engineer', 'AI Engineer', 'Cybersecurity Instructor', 'Software Developer'],
  paragraphs: [
    'Data & AI Engineer with a BSc in Computer Science from Daystar University, experienced in building speech datasets, annotation workflows and QA benchmarks for AI models at Qhala, and processing media datasets at KBC. Skilled in Python, SQL and REST API design, with award-winning hackathon projects.',
    'I collaborate across data science and software teams to deliver reliable data infrastructure, model benchmarking and automated QA pipelines — from Afrolingo\u2019s low-resource language data to Hakii AI\u2019s legal pipelines. Beyond data, I train the next generation of defenders as a Cybersecurity Instructor at CyberPro Global, running live-fire labs, SOC operations and CTF hackathons, and ship end-to-end products as a Volunteer Software Developer at IWAZOLAB.',
  ],
  skills: [
    { name: 'Python · SQL · Pandas', pct: 90 },
    { name: 'Data Engineering (ETL/ELT, Pipelines, QA)', pct: 88 },
    { name: 'Machine Learning & AI (ASR, NLP, RAG)', pct: 80 },
    { name: 'Cybersecurity (SOC, Pentesting, Linux)', pct: 75 },
  ],
  // Full technical toolkit, grouped exactly as on the CV. Rendered as
  // categorized chip rows under the progress bars.
  techStack: [
    {
      label: 'Languages',
      items: ['Python', 'JavaScript (ES6+)', 'SQL', 'C', 'C++', 'PHP'],
    },
    {
      label: 'Frameworks & Libraries',
      items: ['React', 'Django', 'FastAPI', 'Django REST Framework', 'Node.js', 'Laravel', 'Tailwind CSS', 'Pandas', 'NumPy'],
    },
    {
      label: 'Data & AI',
      items: ['Data Curation & Pipelines', 'Dataset Annotation', 'Model Benchmarking & Evaluation', 'QA Testing', 'Power BI'],
    },
    {
      label: 'Systems & DevOps',
      items: ['Linux', 'Docker', 'Kubernetes', 'Git/GitHub', 'REST API Design', 'Database Management'],
    },
    {
      label: 'Cybersecurity',
      items: ['SOC Operations', 'Network Defense', 'Penetration Testing', 'Linux Hardening', 'Threat Analysis'],
    },
  ],
  // The education path, rendered as a compact journey (oldest → current).
  // current: true marks the stop you're on right now — it gets the
  // live "In Progress" treatment.
  education: [
    {
      title: 'Certification in Cybersecurity',
      org: 'CyberPro Global',
      period: '2024 – 2025',
    },
    {
      title: 'Certification in Data Science',
      org: 'Moringa School',
      period: '2024 – 2025',
    },
    {
      title: 'Certification in Artificial Intelligence',
      org: 'Moringa School',
      period: '2026',
    },
    {
      title: 'BSc Computer Science',
      org: 'Daystar University',
      period: 'Sep 2022 – Nov 2026',
    },
  ],
  awards: [
    'Winner — Machakos HackFest 2025',
    '1st Place, Blockchain Track — MKSU Hackfest (Google Developers)',
    '1st Place, People\u2019s Choice — NASA Space Apps Hackathon',
  ],
  languages: ['English (Fluent)', 'Kiswahili (Fluent)'],
}

// ---------------------------------------------------------------------------
// CAREER HIGHLIGHTS — pricing-table-style cards (like the reference site).
// featured: the middle card pops with a shadow + red accents.
// ---------------------------------------------------------------------------
export const networth = [
  { label: 'Hackathon Wins', value: '3', suffix: '× 1st place', featured: false },
  { label: 'Organizations', value: '6', suffix: 'teams served', featured: true },
  { label: 'Certifications', value: '3', suffix: 'specializations', featured: false },
]

// ---------------------------------------------------------------------------
// ACCOMPLISHMENTS — alternating timeline cards.
// period: shown OUTSIDE the card in red uppercase (dates/years).
// ---------------------------------------------------------------------------
export const experience = [
  {
    period: 'Nov 2026',
    role: 'Graduated: BSc Computer Science',
    org: 'Daystar University',
    highlights: ['President of the Daystar IT Association'],
    summary:
      'Graduated with a Bachelor of Science in Computer Science, with key focus on algorithms, data structures, software engineering, database systems, operating systems, computer networks and cybersecurity. Served as President of the Daystar IT Association (2025–2026) along the way.',
  },
  {
    period: '2026 – Present',
    role: 'Cybersecurity Instructor',
    org: 'CyberPro Global',
    // highlights: phrases inside `summary` that get the red-bold treatment
    highlights: ['Kenya National Cybersecurity Hackathon 2026'],
    summary:
      'Deliver hands-on, live-fire cybersecurity training and cohort instruction aligned with industry certifications across foundational, intermediate and advanced tracks. Guide learners through browser-based virtual labs covering SOC Operations, Network Defense (RIP/OSPF routing & VLANs), Linux Server Hardening and AI Threat Testing sandboxes. Organized the Kenya National Cybersecurity Hackathon 2026 and mentor students in CTF hackathons, vulnerability assessment and practical threat mitigation.',
  },
  {
    period: 'Jan 2026 – Present',
    role: 'Volunteer Software Developer',
    org: 'IWAZOLAB',
    summary:
      'Architect and deploy end-to-end web applications and software solutions, directing frontend and backend development initiatives. Design scalable agentic workflows and robust development pipelines for reliable software deployment and lifecycle management. Drive technical research by establishing performance benchmarks, evaluation metrics and code testing across varied architectures.',
  },
  {
    period: 'Jan 2026 – Nov 2026',
    role: 'Data Engineer & Quality Assurance',
    org: 'QHALA',
    highlights: ['Afrolingo'],
    summary:
      'Led Automatic Speech Recognition (ASR) dataset creation, annotation workflows and quality assurance verification for Afrocentric speech models, and researched and built foundational data components for Afrolingo, an Afrocentric low-resource language model. Benchmarked model weights and ran QA testing for Hakii AI, evaluating performance, linguistic accuracy and standards alignment across legal AI pipelines. Co-engineered and tested BodaCare, an AI-driven digital health tracking tool for the informal transport sector.',
  },
  {
    period: 'Aug 2025 – Present',
    role: 'Volunteer Developer & Researcher',
    org: 'Daystar University Centre for AI, Modeling & Digital Trust (DCAMD)',
    summary:
      'Build and maintain research and learning tools using React, Django and Python. Collaborate on AI-driven projects including NLP tools, RAG pipelines and data analytics dashboards.',
  },
  {
    period: '2025 – 2026',
    role: 'President',
    org: 'Daystar IT Association',
    summary:
      'Led strategy and execution of technology initiatives, coordinating student teams and organizing impactful tech events promoting innovation, peer collaboration and skill development.',
  },
  {
    period: '2025',
    role: 'Data Scientist',
    org: 'Kenya Broadcasting Corporation (KBC)',
    summary:
      'Applied machine learning and statistical methods to analyze complex datasets, build predictive models and optimize system performance.',
  },
]

// ---------------------------------------------------------------------------
// PORTFOLIO — cards with filter chips. category drives the filter row.
// image: optional screenshot path in public/ (placeholder shown otherwise).
// link: where the "+" button goes (empty string = no link yet).
// ---------------------------------------------------------------------------
export const projects = [
  {
    title: 'AIRLAB Africa',
    category: 'Web Apps',
    tags: ['React', 'Vite', 'AI Security'],
    image: '',
    short: 'ALB',
    link: 'https://airlabafrica.com/',
    description:
      'Designed and built airlabafrica.com — the official website of AIRLAB, Africa\u2019s premier AI security research laboratory hosted by the Kenya School of Government. A multi-page React + Vite platform spanning AI research, innovation and AI security programmes, reports, careers, the Cyberweek Africa network and the Executive Certificate in Agentic AI for Leaders.',
  },
  {
    title: 'ETENDERX',
    category: 'Blockchain',
    tags: ['AI', 'Blockchain', 'E-Procurement'],
    image: '',
    short: 'ETX',
    link: '',
    description:
      'Winner of Machakos HackFest 2025. Trustless, transparent e-tendering platform automating supplier vetting and unbiased evaluation through blockchain data integrity.',
  },
  {
    title: 'Afrolingo Speech Datasets',
    category: 'AI / ML',
    tags: ['ASR', 'Python', 'QA'],
    image: '',
    short: 'ASR',
    link: '',
    description:
      'Foundational data components for Afrolingo, an Afrocentric low-resource language model: ASR dataset creation, annotation workflows and quality assurance at Qhala.',
  },
  {
    title: 'Hakii AI',
    category: 'AI / ML',
    tags: ['Legal AI', 'Benchmarking', 'QA'],
    image: '',
    short: 'HAK',
    link: 'https://hakii.ai/for-organizations',
    description:
      'Model-weights benchmarking and QA testing evaluating performance, linguistic accuracy and standard alignment across legal AI pipelines.',
  },
  {
    title: 'BodaCare',
    category: 'Health Tech',
    tags: ['Digital Health', 'AI', 'MVP'],
    image: '',
    short: 'BCR',
    link: '',
    description:
      'AI-driven digital health innovation providing accessible health-tech tracking for the informal transport sector. Co-engineered and QA-tested at Qhala.',
  },
  {
    title: 'AstroGenesis',
    category: 'Web Apps',
    tags: ['React', 'Django'],
    image: '',
    short: 'AST',
    link: '',
    description:
      'People\u2019s Choice winner at the NASA Space Apps Hackathon 2025 with a React + Django web platform that helps scientists take on open research questions so no research is left pending, alongside active participation in MLH Hackathons, Kaggle competitions, TryHackMe and HackTheBox.',
  },
]

// ---------------------------------------------------------------------------
// MENTIONS — "Featured In" cards inside the Portfolio section.
// Each entry: press article / newsletter that names Alex.
// ---------------------------------------------------------------------------
export const mentions = [
  {
    title: 'School of Mission and Theology Train in AI Literacy Tools for Ministry and Teaching',
    source: 'Daystar University Profiles',
    date: '',
    image: '/images/mention-ai-literacy.jpg',
    excerpt:
      'Facilitated AI literacy and AI-tools training for faculty at the Nairobi Campus, representing the School of Science, Engineering and Health (SSEH) and DCAMD.',
    link: 'https://profiles.daystar.ac.ke/blog/school-of-mission-and-theology-train-in-ai-literacy-tools-for-ministry-and-teaching',
  },
  {
    title: 'Blockchain Track Winner, MKSU Hackfest 2025 (Predators Team)',
    source: 'MKSU Connect Newsletter, Machakos University',
    date: 'Oct 2025',
    image: '/images/mention-mksu-hackfest.jpg',
    excerpt:
      'Named with the Predators Team, all Daystar University, as Blockchain Track Winner at the MKSU Hackfest with Google Developers.',
    link: 'https://mksu.ac.ke/wp-content/uploads/2026/01/Issue-118.pdf.pdf',
  },
  {
    title: 'DITA Hosts Career Talk, Equips Students in Tech',
    source: 'Daystar University Blog',
    date: '',
    image: '/images/mention-dita-career-talk.jpg',
    excerpt:
      'Delivered the welcome and opening remarks as DITA President at the career talk held in the ICT Theatre, Main Campus Athi River.',
    link: 'https://www.daystar.ac.ke/blog/posts/473/dita-hosts-career-talk-equips-for-students-in-tech.html',
  },
]

// ---------------------------------------------------------------------------
// GALLERY — "Moments" photo grid shown under the Portfolio projects.
// src: photo path in public/ (optimize new photos with
//   node scripts/optimize-photo.mjs <input> public/images/<name>.jpg 900)
// ---------------------------------------------------------------------------
export const gallery = [
  // 1–5: order set via the index numbers on the photo filenames.
  {
    src: '/images/Daystar Graduation - 2026 1.jpg',
    title: 'Daystar Graduation 2026',
    date: '',
  },
  {
    src: '/images/kenya-cyber-hackathon-2026 2.jpg',
    title: 'Kenya National Cybersecurity Hackathon 2026',
    date: '2026',
  },
  {
    src: '/images/cyberweek-ai-workshop 3.jpg',
    title: 'Cyberweek Pre-AI Workshop',
    date: '',
  },
  {
    src: '/images/merishaw-academy-launch 4.jpg',
    title: 'Merishaw Cybersecurity Academy Launch',
    date: '',
  },
  {
    src: '/images/hakii-ai-to-the-world 5.jpg',
    title: 'Hakii AI to the World',
    date: '',
  },
  {
    src: '/images/ambassador-philip-thigo.jpg',
    title: 'With Ambassador Philip Thigo, MBS',
    date: '',
  },
  {
    src: '/images/agile-innovation-chapter-2.jpg',
    title: 'Agile Innovation Chapter 2',
    date: '',
  },
  {
    src: '/images/nasa-space-apps-pre-workshop.jpg',
    title: 'NASA Space Apps Pre-Workshop',
    date: '',
  },
  {
    src: '/images/mindhyve-ai-launch.jpg',
    title: 'Mindhyve AI Launch in Kenya',
    date: '',
  },
  {
    src: '/images/google-devs-hackathon-2025.jpg',
    title: 'Google Developers Hackathon Champions',
    date: '2025',
  },
  {
    src: '/images/nasa-spaceapps-2025.jpg',
    title: 'NASA Space Apps Hackathon',
    date: '2025',
  },
]

// ---------------------------------------------------------------------------
// QUOTES — carousel on the red band (authorTitle = small caption).
// image: portrait of the quoted person (falls back to initials if omitted).
// Portrait sources (Wikimedia Commons):
//   Deming: U.S. FDA, public domain
//   Fiorina: Gage Skidmore, CC BY-SA 2.0
//   Berners-Lee: Web Summit, CC BY 4.0
// ---------------------------------------------------------------------------
export const quotes = [
  {
    text: 'Without data, you are just another person with an opinion.',
    author: 'W. Edwards Deming',
    authorTitle: 'Statistician',
    image: '/images/quote-deming.jpg',
  },
  {
    text: 'The goal is to turn data into information, and information into insight.',
    author: 'Carly Fiorina',
    authorTitle: 'Former CEO, Hewlett-Packard',
    image: '/images/quote-fiorina.jpg',
  },
  {
    text: 'Data is a precious thing and will last longer than the systems themselves.',
    author: 'Tim Berners-Lee',
    authorTitle: 'Inventor of the Web',
    image: '/images/quote-berners-lee.jpg',
  },
]

// ---------------------------------------------------------------------------
// ARTICLES — blog-style cards. Keep the array empty [] to hide the section.
// Add your posts: { title, source, date, excerpt, link, image? }
// ---------------------------------------------------------------------------
export const articles = []

// Navigation menu
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Accomplishments', href: '#accomplishments' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Quotes', href: '#quotes' },
  { label: 'Contact', href: '#contact' },
]
