export const projects = [
  {
    id: 1,
    title: 'Queryproof',
    subtitle: 'Python · FastAPI · Node.js · Elasticsearch',
    description:
      'Multi-service natural-language-to-Elasticsearch engine for FDA drug-enforcement datasets that translates user prompts into optimized queries and flags slow query patterns.',
    technologies: [
      'Python',
      'FastAPI',
      'Node.js',
      'Express.js',
      'Elasticsearch',
      'MongoDB',
      'Gemini',
      'OpenAI',
      'Anthropic',
    ],
    githubUrl: 'https://github.com/AyushKumar2555/es-query-intelligence',
    accent: 'from-emerald-500/20 to-cyan-500/20',
    bar: 'from-emerald-500 to-cyan-500',
    borderHover: 'hover:border-emerald-500/40',
    icon: '🔍',
    caseStudy: {
      problem:
        'Writing raw Elasticsearch DSL is slow, error-prone, and requires deep index schema knowledge — teams need a secure way to generate and track queries from natural language.',
      solution:
        'Built a multi-service engine with an Express.js API gateway connected to a FastAPI inference service orchestrating Gemini, OpenAI, and Anthropic APIs, persisting query logs and latency metrics in MongoDB.',
      architecture:
        'Express.js API Gateway\n  ↓\nFastAPI Inference Service — Gemini · OpenAI · Anthropic\n  ↓\nElasticsearch (query execution) · MongoDB (logs & latency metrics)',
      highlights: [
        'Natural language → optimized Elasticsearch queries for FDA drug-enforcement datasets',
        'Multi-LLM orchestration across Gemini, OpenAI, and Anthropic',
        'Express.js API gateway + FastAPI inference microservice',
        'Query execution logs and latency metrics persisted in MongoDB',
        'Slow-query pattern detection for safer search operations',
      ],
      role: 'Full Stack · Backend · AI Integration',
    },
  },
  {
    id: 2,
    title: 'Job Listing Automation & Cloud Deployment',
    subtitle: 'Node.js · React · AWS EC2 · Nginx',
    description:
      'Automated aggregation pipeline that scrapes, deduplicates, and filters job listings daily, delivering scheduled email digests — deployed on AWS EC2 with Nginx.',
    technologies: ['Node.js', 'React', 'AWS EC2', 'Linux', 'Nginx', 'SSH'],
    githubUrl: null,
    accent: 'from-sky-500/20 to-blue-500/20',
    bar: 'from-sky-500 to-blue-500',
    borderHover: 'hover:border-sky-500/40',
    icon: '📡',
    private: true,
    caseStudy: {
      problem:
        'Job search across multiple sources is noisy and repetitive — listings need aggregation, filtering, and scheduled delivery without constant manual checking.',
      solution:
        'Engineered a Node.js automation pipeline for scrape → dedupe → filter → email digest, then provisioned an AWS EC2 Linux server with Nginx for continuous hosting.',
      architecture:
        'Job Sources → Node.js Aggregation Pipeline\n  → Dedup + Preference Filters → Scheduled Email Digest\n\nAWS EC2 (Ubuntu) · Nginx · SSH hardening · env management',
      highlights: [
        'Scrapes, deduplicates, and filters job listings on a schedule',
        'Configurable preference-based filtering and email digests',
        'AWS EC2 Linux provisioning with Nginx reverse proxy',
        'SSH hardening and environment-variable management for secure hosting',
      ],
      role: 'Backend · Cloud Deployment',
    },
  },
  {
    id: 3,
    title: 'VideoTube Backend API',
    subtitle: 'Node.js · Express · MongoDB · Cloudinary',
    description:
      'Modular MVC REST API featuring JWT authentication, role-based access control (RBAC), and chunked media uploads via Multer and Cloudinary.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'JWT', 'Multer'],
    githubUrl: 'https://github.com/AyushKumar2555/videotube-frontend',
    accent: 'from-violet-500/20 to-purple-500/20',
    bar: 'from-violet-500 to-purple-500',
    borderHover: 'hover:border-violet-500/40',
    icon: '▶',
    caseStudy: {
      problem:
        'Needed a YouTube-style backend with secure auth, media uploads, and clean MVC separation.',
      solution:
        'Designed a modular REST API with JWT auth, RBAC, and a Multer + Cloudinary media pipeline.',
      architecture:
        'Express REST API → MongoDB\nMulter → Cloudinary CDN · JWT middleware · MVC modules · RBAC',
      highlights: [
        'JWT authentication with role-based access control',
        'Chunked media uploads via Multer and Cloudinary',
        'Modular MVC architecture on Express.js',
        'MongoDB for users, videos, and metadata',
      ],
      role: 'Backend Developer',
    },
  },
];

export const RESUME_PATH = '/Ayush_Kumar_Resume.pdf';

export const nowBuilding = [
  { name: 'Queryproof', stack: 'FastAPI · Express · Elasticsearch · Multi-LLM', status: 'active' },
  { name: 'Job Listing Automation', stack: 'Node.js · AWS EC2 · Nginx', status: 'active' },
  { name: 'Portfolio Contact API', stack: 'Node.js · Express · Nodemailer', status: 'in progress' },
];
