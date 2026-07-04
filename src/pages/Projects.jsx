import { lazy, Suspense, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { projects } from '../data/projects';

const ProjectsScene = lazy(() => import('../components/three/ProjectsScene'));

const Projects = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="py-24 relative border-t border-zinc-900 overflow-hidden">
      <Suspense fallback={null}>
        <ProjectsScene />
      </Suspense>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading
          label="projects"
          title="Production"
          highlight="Backend Work"
          description="Three professional projects — click any card for the full case study."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} index={index} onOpen={setSelected} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-12 grid grid-cols-3 gap-4 max-w-lg mx-auto">
            {[
              { label: 'Languages', value: '3' },
              { label: 'Professional', value: '3' },
              { label: 'Stack', value: 'Node · Py · Java' },
            ].map(({ label, value }) => (
              <div key={label} className="text-center p-4 card-glass rounded-lg">
                <div className="font-mono text-lg text-accent mb-1">{value}</div>
                <div className="font-mono text-[10px] text-zinc-500 uppercase">{label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
};

export default Projects;
