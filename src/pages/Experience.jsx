import { lazy, Suspense } from 'react';
import { BuildingOffice2Icon } from '@heroicons/react/24/outline';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

const ExperienceScene = lazy(() => import('../components/three/ExperienceScene'));

const experiences = [
  {
    company: 'TecDune Services LLP',
    subtitle: 'Subsidiary of DataGardener, UK',
    role: 'Software Engineer Trainee',
    period: 'Dec 2025 — Present',
    highlights: [
      'Backend services & automation workflows with Node.js and Python',
      'Redis + BullMQ for async job processing and queue management',
      'AWS S3 integration for cloud storage',
      'Elasticsearch for search, analytics, and query intelligence',
    ],
    current: true,
  },
  {
    company: 'Cetpa Infotech',
    role: 'Java Full Stack Developer — Training',
    period: 'May — Nov 2025',
    highlights: [
      'Java, Spring Boot, Hibernate, React.js, REST APIs, MySQL',
      'Full-stack MVC applications with OOP principles',
      'RESTful API design and frontend-backend integration',
    ],
    current: false,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative border-t border-zinc-900 overflow-hidden">
      <Suspense fallback={null}>
        <ExperienceScene />
      </Suspense>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading
          label="experience"
          title="Where I"
          highlight="Build"
          description="Professional backend engineering and full-stack training experience."
        />

        <div className="relative">
          <div className="absolute left-[19px] top-8 bottom-8 w-px bg-gradient-to-b from-accent/50 via-zinc-800 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <ScrollReveal key={index} delay={index * 0.15}>
              <div className="relative md:pl-12">
                <div className="absolute left-0 top-8 w-10 h-10 rounded-full bg-[#050505] border-2 border-accent/40 hidden md:flex items-center justify-center z-10">
                  <BuildingOffice2Icon className="h-4 w-4 text-accent" />
                </div>

                <div className="card-glass rounded-xl p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
                        {exp.current && (
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-accent/10 text-accent border border-accent/30">
                            LIVE
                          </span>
                        )}
                      </div>
                      <p className="text-accent/80 font-medium">{exp.company}</p>
                      {exp.subtitle && (
                        <p className="font-mono text-xs text-zinc-500 mt-1">{exp.subtitle}</p>
                      )}
                    </div>
                    <span className="font-mono text-xs text-zinc-500 shrink-0">{exp.period}</span>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-zinc-400 text-sm">
                        <span className="font-mono text-accent mt-0.5">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
