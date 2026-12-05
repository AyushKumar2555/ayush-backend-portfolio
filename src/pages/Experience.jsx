import { lazy, Suspense } from 'react';
import { BuildingOffice2Icon } from '@heroicons/react/24/outline';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

const ExperienceScene = lazy(() => import('../components/three/ExperienceScene'));

const experiences = [
  {
    company: 'TecDune Services LLP',
    subtitle: 'Subsidiary of DataGardener, UK',
    role: 'Software Engineer',
    period: 'Sep 2026 — Present',
    highlights: [
      'Architect and maintain high-throughput backend services and automated data pipelines using Node.js and Python, processing daily background jobs via Redis workers',
      'Optimize Elasticsearch indexing and query execution across large enterprise datasets, reducing search latency and preventing indexing bottlenecks',
      'Lead root-cause analysis and production troubleshooting across API integrations and AWS services, improving system reliability and reducing recurring job failures',
    ],
    current: true,
  },
  {
    company: 'TecDune Services LLP',
    subtitle: 'Subsidiary of DataGardener, UK',
    role: 'Software Engineer Trainee — Backend Development',
    period: 'Dec 2025 — Aug 2026',
    highlights: [
      'Built and maintained RESTful APIs and asynchronous data-ingestion workflows for a data-intensive enterprise platform',
      'Engineered automated retry mechanisms and dead-letter handling for search-indexing tasks, ensuring data consistency during peak ingestion windows',
      'Streamlined Linux server administration, Git release workflows, and production deployments to reduce deployment turnaround time',
    ],
    current: false,
  },
  {
    company: 'Cetpa Infotech',
    role: 'Java Full Stack Developer — Training & Certification',
    period: 'May — Nov 2025',
    highlights: [
      'Completed intensive training in Java, Spring Boot, Hibernate, REST APIs, and MySQL',
      'Built full-stack MVC applications with relational database integration',
      'Applied OOP principles and RESTful API design across frontend-backend workflows',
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
              <ScrollReveal key={`${exp.company}-${exp.role}`} delay={index * 0.15}>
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
