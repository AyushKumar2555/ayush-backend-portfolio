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
    items: ['Node.js', 'Express.js', 'FastAPI', 'Spring Boot', 'REST APIs', 'JWT', 'Microservices'],
  },
  {
    icon: CircleStackIcon,
    title: 'Data & Search',
    items: ['MongoDB', 'MySQL', 'Elasticsearch', 'Kibana', 'Redis', 'BullMQ'],
  },
  {
    icon: CloudIcon,
    title: 'Infrastructure',
    items: ['AWS S3', 'Linux', 'Server Deployment', 'Docker', 'Queue Processing'],
  },
  {
    icon: WrenchScrewdriverIcon,
    title: 'Languages & Tools',
    items: ['JavaScript', 'Python', 'Java', 'Git', 'Postman', 'VS Code', 'IntelliJ'],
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
          description="Designing scalable APIs, async job pipelines, and data processing workflows — from Elasticsearch intelligence to production microservices."
        />

        <div className="grid lg:grid-cols-5 gap-8 mb-16">
          <ScrollReveal className="lg:col-span-3">
            <div className="card-glass rounded-xl p-8 h-full">
              <p className="font-mono text-accent text-xs mb-4">{'>'} cat summary.txt</p>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  Software Engineer with hands-on experience building scalable backend applications,
                  RESTful APIs, and data processing systems. Currently at{' '}
                  <span className="text-white">TecDune Services LLP</span> (DataGardener, UK),
                  developing automation workflows with Node.js and Python.
                </p>
                <p>
                  I work extensively with{' '}
                  <span className="text-accent/90">Redis</span>,{' '}
                  <span className="text-accent/90">BullMQ</span>,{' '}
                  <span className="text-accent/90">AWS S3</span>, and{' '}
                  <span className="text-accent/90">Elasticsearch</span> — building systems
                  that handle real data at scale with clean architecture and async processing patterns.
                </p>
                <p>
                  Previously trained as a Java Full Stack Developer at Cetpa Infotech, where I
                  built MVC-based applications with Spring Boot, Hibernate, and React.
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
