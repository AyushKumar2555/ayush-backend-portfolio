import { lazy, Suspense } from 'react';
import {
  CpuChipIcon,
  CircleStackIcon,
  CloudIcon,
  WrenchScrewdriverIcon,
  AcademicCapIcon,
} from '@heroicons/react/24/outline';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

const AboutScene = lazy(() => import('../components/three/AboutScene'));

const skillGroups = [
  {
    icon: CpuChipIcon,
    title: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'REST APIs',
      'JWT',
      'API Gateway',
      'Microservices',
    ],
  },
  {
    icon: CircleStackIcon,
    title: 'Data & Search',
    items: ['Elasticsearch', 'Redis', 'Lua Scripts', 'MongoDB', 'MySQL', 'BullMQ'],
  },
  {
    icon: CloudIcon,
    title: 'Cloud & DevOps',
    items: ['AWS EC2', 'AWS S3', 'Linux', 'Nginx', 'Docker', 'Prometheus'],
  },
  {
    icon: WrenchScrewdriverIcon,
    title: 'Languages & AI',
    items: ['JavaScript', 'Python', 'Java', 'SQL', 'Multi-LLM Integration', 'Postman'],
  },
];


const About = () => {
  return (
    <section id="about" className="py-24 relative border-t border-zinc-900 overflow-hidden">
      <Suspense fallback={null}>
        <AboutScene />
      </Suspense>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading
          label="about"
          title="Engineering"
          highlight="Backend Systems"
          description="Building scalable APIs, distributed rate limiting, async pipelines, and LLM-powered automation — from Redis Lua gateways to Elasticsearch intelligence."

        />

        <div className="grid lg:grid-cols-5 gap-8 mb-16">
          <ScrollReveal className="lg:col-span-3">
            <div className="card-glass rounded-xl p-8 h-full">
              <p className="font-mono text-accent text-xs mb-4">{'>'} cat summary.txt</p>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  Backend Software Engineer with 1+ year of production experience building scalable,
                  data-intensive services and distributed workflows in Node.js and Python. Currently at{' '}
                  <span className="text-white">TecDune Services LLP</span> (DataGardener, UK).
                </p>
                <p>
                  I optimize Elasticsearch indexing pipelines, manage asynchronous job queues with{' '}
                  <span className="text-accent/90">Redis</span>, and deploy resilient microservices on{' '}
                  <span className="text-accent/90">AWS</span> — debugging high-throughput APIs,
                  reducing latency, and integrating LLM-powered automation into backend architectures.
                </p>
                <p>
                  Previously trained as a Java Full Stack Developer at Cetpa Infotech, building
                  MVC applications with Spring Boot, Hibernate, and MySQL.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-2" delay={0.15}>
            <div className="card-glass rounded-xl p-8 flex flex-col justify-center h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
                  <AcademicCapIcon className="h-5 w-5 text-accent" />
                </div>
                <span className="font-mono text-xs text-zinc-500">education</span>
              </div>
              <h3 className="text-white font-semibold text-lg mb-1">
                B.Tech — Computer Science
              </h3>
              <p className="text-zinc-400 text-sm mb-3">
                IET, Dr. Ram Manohar Lohia Avadh University
              </p>
              <div className="flex gap-4 font-mono text-xs">
                <span className="text-zinc-500">2021 – 2025</span>
                <span className="text-accent">CGPA 7.25</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillGroups.map(({ icon: Icon, title, items }, index) => (
            <ScrollReveal key={title} delay={index * 0.08}>
              <div className="card-glass rounded-xl p-6 group h-full">
                <div className="flex items-center gap-3 mb-5">
                  <Icon className="h-5 w-5 text-accent" />
                  <h3 className="font-mono text-sm text-white">{title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] px-2.5 py-1 rounded bg-zinc-900 text-zinc-500 border border-zinc-800 group-hover:border-zinc-700 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
