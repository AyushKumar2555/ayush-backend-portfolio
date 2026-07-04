export const projects = [
  {
    id: 1,
    title: 'ES Query Intelligence Platform',
    subtitle: 'AI · Elasticsearch · Full Stack · DevOps',
    description:
      'Monorepo platform that converts natural language into Elasticsearch DSL queries via LLMs — with JWT auth, per-user query history, Express API gateway, FastAPI AI service, and production-ready Docker + Jenkins + AWS ECS deployment.',
    technologies: [
      'React',
      'Vite',
      'Express',
      'FastAPI',
      'MongoDB Atlas',
      'Docker',
      'Jenkins',
      'AWS ECS',
    ],
    githubUrl: 'https://github.com/AyushKumar2555/es-query-intelligence',
    accent: 'from-emerald-500/20 to-cyan-500/20',
    bar: 'from-emerald-500 to-cyan-500',
    borderHover: 'hover:border-emerald-500/40',
    icon: '🔍',
    caseStudy: {
      problem:
        'Writing raw Elasticsearch DSL is slow, error-prone, and requires deep index schema knowledge — teams need a secure, multi-user way to generate and track queries.',
      solution:
        'Built a full-stack monorepo with React UI, Express API gateway, and FastAPI AI microservice. Supports mock/Gemini/OpenAI/Anthropic providers, JWT auth, MongoDB history, and CI/CD to AWS.',
      architecture:
        'apps/web (React + Vite :5173)\n  ↓ proxy /api\napps/api (Express :3000) — JWT auth, MongoDB Atlas history\n  ↓\napps/ai-service (FastAPI :8000) — LLM query analysis\n\ninfra: Docker · nginx · Jenkinsfile · Terraform (AWS ECS Fargate + ECR + ALB)',
      highlights: [
        'Natural language → Elasticsearch DSL with multi-provider LLM support (Gemini, OpenAI, Anthropic, mock)',
        'JWT auth — register, login, protected /analyze, /history, /stats routes',
        'MongoDB Atlas for per-user query history and persistence',
        'One-command local dev: npm start (AI :8000 · API :3000 · Web :5173)',
        'Jenkins CI/CD — pytest, Docker builds, ECR push, ECS deploy on main',
        'Terraform AWS ECS Fargate deployment with nginx reverse proxy',
      ],
      role: 'Full Stack · Backend · DevOps',
      localRun: 'npm start → http://localhost:5173',
      cicd: 'Jenkinsfile — Test → Build Web → Build Docker → Deploy ECS',
    },
  },
  {
    id: 2,
    title: 'Backend Data Processing Pipeline',
    subtitle: 'Node.js · Python · Redis · BullMQ',
    description:
      'Production pipeline integrating Node.js APIs with Python scripts for large-scale data validation, transformation, and workflow automation. Redis powers caching, session management, and BullMQ async job queues.',
    technologies: ['Node.js', 'Python', 'MongoDB', 'Redis', 'BullMQ', 'AWS S3'],
    githubUrl: null,
    accent: 'from-amber-500/20 to-orange-500/20',
    bar: 'from-amber-500 to-orange-500',
    borderHover: 'hover:border-amber-500/40',
    icon: '⚡',
    private: true,
    caseStudy: {
      problem:
        'Large volumes of incoming data needed validation, transformation, and async processing at TecDune without blocking API responses.',
      solution:
        'Designed a Node.js + Python pipeline with Redis caching and BullMQ job queues for reliable background processing.',
      architecture:
        'Node.js REST API → BullMQ Job Queue → Python Workers\nRedis (cache + sessions) · MongoDB (documents) · AWS S3 (file storage)',
      highlights: [
        'Async job processing with BullMQ workers',
        'Python scripts for data validation and transformation',
        'Redis caching layer for session and hot data',
        'AWS S3 integration for cloud file storage',
      ],
      role: 'Software Engineer Trainee @ TecDune Services',
    },
  },
  {
    id: 3,
    title: 'VideoTube Platform',
    subtitle: 'REST API · JWT · Cloudinary',
    description:
      'Full-stack video platform with a REST API featuring JWT authentication, video uploads via Multer and Cloudinary, modular MVC architecture, and role-based access control.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'JWT', 'React'],
    githubUrl: 'https://github.com/AyushKumar2555/videotube-frontend',
    accent: 'from-violet-500/20 to-purple-500/20',
    bar: 'from-violet-500 to-purple-500',
    borderHover: 'hover:border-violet-500/40',
    icon: '▶',
    caseStudy: {
      problem:
        'Needed a YouTube-style platform with secure auth, video uploads, and clean separation between API and frontend.',
      solution:
        'Built a REST API with JWT auth, Cloudinary media pipeline, and RBAC — paired with a React frontend.',
      architecture:
        'React (Vite) Frontend → Express REST API → MongoDB\nMulter → Cloudinary CDN · JWT middleware · MVC modules',
      highlights: [
        'JWT authentication with role-based access control',
        'Video upload pipeline via Multer + Cloudinary',
        'Modular MVC architecture on Express.js',
        'MongoDB for users, videos, and metadata',
      ],
      role: 'Full Stack Developer',
    },
  },
];

export const RESUME_PATH = '/Ayush_Kumar_Resume.pdf';

export const nowBuilding = [
  { name: 'Portfolio Contact API', stack: 'Node.js · Express · Nodemailer', status: 'in progress' },
  { name: 'ES Query Intelligence', stack: 'Express · FastAPI · Jenkins · AWS ECS', status: 'active' },
];
