export const HX = (url: string, width = 2048) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(url)}&w=${width}&q=85`;

const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';

export const STUDIO_ASSETS = {
  plate: HX(CF + 'hf_20261204_135238_bb58a1dd-1051-4365-ae4b-06ea9ca14936.png'),
  casePlate: HX(CF + 'hf_20261204_135240_1f9d983c-0958-4d77-9e58-ccba9c43b525.png'),
  cut: HX(CF + 'hf_20261204_135819_ffaccb5a-22fd-474d-a327-c2a3b0a3d4af.png'),
  badge: HX(CF + 'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png', 1200),
  trans: CF + 'hf_20261204_135646_2a84c1ba-0e29-4bf2-9c73-e9abf35860dc.mp4',
} as const;

export const PROFILE = {
  fullName: 'Afjal Khan',
  wordmark: 'AFJAL KHAN',
  scriptTag: 'ai & full-stack',
  roleLine: 'AI ENGINEER · FULL STACK',
  location: 'Mumbai, Maharashtra',
  phone: '+91 7559127572',
  email: 'afjalkk1704@gmail.com',
  githubHandle: '@afjalk09',
  githubUrl: 'https://github.com/afjalk09',
  linkedinHandle: 'in/afjalkhan1704',
  linkedinUrl: 'https://www.linkedin.com/in/afjalkhan1704/',
  aiResumePdf: '/assets/aistudio/Afjal-Khan-AI-Engineer_227cca8d.pdf',
  fullStackResumePdf: '/assets/aistudio/Afjal-Khan-Full-Stack-Developer_70054519.pdf',
  photoUrl: '/assets/aistudio/afjalnewphoto_38a1c588.jpeg',
  summary:
    'Computer Engineering undergraduate (9.5 CGPA) building production LLM workflows, RAG systems, multi-agent pipelines, and scalable React / Node.js web platforms.',
} as const;

export const ABOUT_PARAGRAPHS = [
  'I am Afjal Khan, a B.Tech. Computer Engineering student at St. John College of Engineering and Management, University of Mumbai (2023–2027), maintaining a 9.5 / 10 CGPA.',
  'My work sits at the intersection of applied AI engineering and full-stack software development. I design Retrieval-Augmented Generation (RAG) assistants, stateful multi-agent workflows with LangGraph and LangChain, and end-to-end web products backed by PostgreSQL, Prisma ORM, Express.js, and FastAPI.',
  'Through internships at Enjay IT Solutions (Sangam CRM) and DLLE, along with research at CRRC on the SAANJH senior care platform, I focus on turning complex data pipelines and LLM capabilities into reliable tools that non-technical users can operate effortlessly.',
] as const;

export const FOCUS_PILLARS = [
  {
    index: '01',
    title: 'Agentic AI & RAG Systems',
    body: 'Text-to-SQL schema retrieval, multi-agent orchestration, vector search with ChromaDB and FAISS, and multi-modal verification pipelines.',
  },
  {
    index: '02',
    title: 'Full-Stack Web Platforms',
    body: 'Responsive TypeScript interfaces in React and Next.js paired with Node.js, Express.js, FastAPI, webhooks, and PostgreSQL databases.',
  },
  {
    index: '03',
    title: 'Workflow Automation & Cloud',
    body: 'Connecting LLMs, speech recognition, and external APIs via n8n webhooks, Docker containers, AWS EC2, Vercel, Railway, and Render.',
  },
] as const;

export const PORTFOLIO_HIGHLIGHTS = [
  { value: '9.5 / 10', label: 'B.Tech. CGPA' },
  { value: '5', label: 'Shipped AI & Web Projects' },
  { value: '3', label: 'Internships & Research' },
  { value: '4', label: 'Certifications & Courses' },
] as const;

export interface CaseItem {
  id: 'truthlens' | 'helpdesk' | 'majdoor' | 'trip-planner' | 'resume-analyzer' | 'stack-3d';
  ticketTitle: string;
  ticketRows: [string, string, string];
  keyLabel: string;
  description: string;
  tech: string[];
  linkUrl: string;
  linkLabel: string;
}

export const PORTFOLIO_CASES: CaseItem[] = [
  {
    id: 'truthlens',
    ticketTitle: 'TRUTHLENS AI',
    ticketRows: ['MULTI-AGENT FACT CHECK', 'NEXT.JS · N8N · MISTRAL', 'LIVE DEMO · 2026'],
    keyLabel: 'truthlens ai',
    description:
      '— verifies text, image and video claims against Google Fact Check and Tavily evidence using n8n workflows.',
    tech: ['Next.js', 'TypeScript', 'n8n', 'Mistral AI', 'Qwen 3.5 Omni', 'ElevenLabs', 'Tavily'],
    linkUrl: 'https://github.com/afjalk09',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'helpdesk',
    ticketTitle: 'AI HELP DESK',
    ticketRows: ['SUPPORT AUTOMATION', 'REACT · PRISMA · GROQ', 'LIVE DEMO · 2026'],
    keyLabel: 'ai help desk',
    description:
      '— turns incoming emails into PostgreSQL tickets, then classifies, summarizes and drafts replies with Groq.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Groq'],
    linkUrl: 'https://github.com/afjalk09',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'majdoor',
    ticketTitle: 'MAJDOORSAARTHI',
    ticketRows: ['LOCAL JOB MARKETPLACE', 'REACT · NODE · POSTGRES', 'LIVE DEMO · 2025'],
    keyLabel: 'majdoorsaarthi',
    description:
      '— matches local job postings with nearby skilled workers, with offer flows, payment logs and ratings.',
    tech: ['React', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL'],
    linkUrl: 'https://github.com/afjalk09',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'trip-planner',
    ticketTitle: 'TRIP PLANNER',
    ticketRows: ['LANGGRAPH AGENTS', 'PYTHON · GROQ · TAVILY', 'AI SYSTEM · 2026'],
    keyLabel: 'trip planner',
    description:
      '— specialized LangGraph agents coordinate flights, hotels and schedules into one complete itinerary.',
    tech: ['Python', 'LangGraph', 'Groq', 'TypedDict', 'AviationStack', 'Tavily Search'],
    linkUrl: 'https://github.com/afjalk09',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'resume-analyzer',
    ticketTitle: 'RESUME MATCHER',
    ticketRows: ['SEMANTIC JOB SEARCH', 'GEMINI · FAISS · STREAMLIT', 'ML TOOL · 2025'],
    keyLabel: 'resume analyzer',
    description:
      '— analyzes resumes with Gemini and recommends roles using FAISS vector similarity search.',
    tech: ['Python', 'Streamlit', 'Gemini API', 'FAISS'],
    linkUrl: 'https://github.com/afjalk09',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'stack-3d',
    ticketTitle: '3D TECH CORE',
    ticketRows: ['INTERACTIVE TOPOLOGY', 'THREE.JS · WEBGL PBR', 'SKILLS · 2026'],
    keyLabel: '3d stack core',
    description:
      '— drag to orbit the interactive 3D architecture mapping Afjal’s AI, backend and frontend stack.',
    tech: ['Python', 'TypeScript', 'LangChain', 'LangGraph', 'ChromaDB', 'React', 'PostgreSQL', 'Docker'],
    linkUrl: 'https://github.com/afjalk09',
    linkLabel: 'Explore Resume',
  },
];

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  bullets: string[];
  accent: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'AI Development Intern',
    org: 'Enjay IT Solutions Ltd., Sangam CRM',
    period: 'May 2026 – Aug 2026',
    accent: 'RAG · Text-to-SQL',
    bullets: [
      'Built a text-to-SQL assistant that lets Sangam CRM users query business data in plain English.',
      'Implemented retrieval-augmented generation (RAG) in Python with LangChain and ChromaDB, passing relevant database schema embeddings to the Gemini API for accurate SQL generation.',
    ],
  },
  {
    role: 'Student Research Assistant',
    org: 'CRRC, SAANJH Research Project',
    period: 'Oct 2025 – Present',
    accent: 'Research · Healthcare Platform',
    bullets: [
      'Collect data, support experiments and document findings for a digital platform serving senior care homes.',
    ],
  },
  {
    role: 'Web Development Intern',
    org: 'Department of Lifelong Learning and Extension (DLLE)',
    period: '19–28 May 2025',
    accent: 'WordPress · Responsive UI',
    bullets: [
      'Developed and updated college website pages in WordPress using PHP, HTML and CSS.',
      'Reorganized navigation menus and adapted page layouts cleanly across screen sizes.',
    ],
  },
];

export const EDUCATION = {
  school: 'St. John College of Engineering and Management, University of Mumbai',
  degree: 'B.Tech. in Computer Engineering',
  period: '2023 – 2027',
  cgpa: '9.5 / 10',
  coursework: [
    'Data Structures and Algorithms',
    'Operating Systems',
    'Object-Oriented Programming',
    'Database Management Systems',
  ],
} as const;

export const SKILL_GROUPS = [
  {
    label: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript (ES6+)', 'C++', 'Java', 'SQL', 'PHP'],
  },
  {
    label: 'AI & ML',
    items: [
      'LLMs',
      'LangChain',
      'LangGraph',
      'RAG',
      'Hugging Face Transformers',
      'Gemini API',
      'Groq',
      'ChromaDB',
      'FAISS',
    ],
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3', 'Streamlit'],
  },
  {
    label: 'Backend & Data',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Webhooks', 'PostgreSQL', 'MySQL', 'Prisma ORM'],
  },
  {
    label: 'Tools & Cloud',
    items: ['Git', 'GitHub', 'Docker', 'AWS EC2', 'n8n', 'Postman', 'Vercel', 'Railway', 'Render'],
  },
] as const;

export const CERTIFICATIONS = [
  { title: 'AI Agents Fundamentals', issuer: 'Hugging Face', year: '2026' },
  { title: 'Database and SQL', issuer: 'Infosys Springboard', year: 'Course' },
  { title: 'Angular and API Development', issuer: 'KantaScript', year: 'Course' },
  { title: 'GitHub Basics', issuer: 'Simplilearn', year: 'Course' },
] as const;

export interface StackNode3D {
  name: string;
  group: 'AI & ML' | 'Backend' | 'Frontend' | 'Cloud & Tools';
  detail: string;
  color: string;
  orbitRadius: number;
  orbitSpeed: number;
  phase: number;
  height: number;
}

export const STACK_NODES_3D: StackNode3D[] = [
  {
    name: 'LangGraph',
    group: 'AI & ML',
    detail: 'Stateful multi-agent orchestration for Trip Planner & tool routing',
    color: '#d97757',
    orbitRadius: 2.35,
    orbitSpeed: 0.34,
    phase: 0.0,
    height: 0.65,
  },
  {
    name: 'Gemini API',
    group: 'AI & ML',
    detail: 'Text-to-SQL generation for Sangam CRM and semantic resume analysis',
    color: '#e6b89c',
    orbitRadius: 2.35,
    orbitSpeed: 0.34,
    phase: 1.57,
    height: -0.4,
  },
  {
    name: 'ChromaDB',
    group: 'AI & ML',
    detail: 'Schema embeddings & vector retrieval in production RAG pipelines',
    color: '#b84a56',
    orbitRadius: 2.35,
    orbitSpeed: 0.34,
    phase: 3.14,
    height: 0.35,
  },
  {
    name: 'FAISS',
    group: 'AI & ML',
    detail: 'Fast vector similarity search powering job recommendation engine',
    color: '#d97757',
    orbitRadius: 2.35,
    orbitSpeed: 0.34,
    phase: 4.71,
    height: -0.55,
  },
  {
    name: 'Next.js',
    group: 'Frontend',
    detail: 'Full-stack TypeScript frontend powering TruthLens AI on Vercel',
    color: '#f5ece4',
    orbitRadius: 3.25,
    orbitSpeed: -0.22,
    phase: 0.5,
    height: 0.85,
  },
  {
    name: 'React',
    group: 'Frontend',
    detail: 'Interactive dashboards for AI Help Desk & MajdoorSaarthi',
    color: '#f5ece4',
    orbitRadius: 3.25,
    orbitSpeed: -0.22,
    phase: 2.09,
    height: -0.25,
  },
  {
    name: 'PostgreSQL',
    group: 'Backend',
    detail: 'Relational storage with Prisma ORM for tickets, offers & payments',
    color: '#c98a7a',
    orbitRadius: 3.25,
    orbitSpeed: -0.22,
    phase: 3.66,
    height: 0.2,
  },
  {
    name: 'Node & Express',
    group: 'Backend',
    detail: 'Webhook ingestion, REST APIs and ticket automation microservices',
    color: '#c98a7a',
    orbitRadius: 3.25,
    orbitSpeed: -0.22,
    phase: 5.23,
    height: -0.7,
  },
  {
    name: 'n8n Workflows',
    group: 'Cloud & Tools',
    detail: 'Multi-modal automation bridging Mistral, Qwen 3.5 Omni & ElevenLabs',
    color: '#9e3a46',
    orbitRadius: 3.95,
    orbitSpeed: 0.16,
    phase: 1.1,
    height: 0.45,
  },
  {
    name: 'Docker & AWS',
    group: 'Cloud & Tools',
    detail: 'Containerized deployments across AWS EC2, Render, Vercel & Railway',
    color: '#9e3a46',
    orbitRadius: 3.95,
    orbitSpeed: 0.16,
    phase: 4.2,
    height: -0.35,
  },
];
