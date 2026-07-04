import { CodeBracketIcon, LockClosedIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';

const ProjectCard = ({ project, index, onOpen }) => {
  return (
    <article
      className={`group card-glass rounded-xl overflow-hidden transition-all duration-300 cursor-pointer ${project.borderHover}`}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(project)}
      role="button"
      tabIndex={0}
    >
      <div className={`h-1 bg-gradient-to-r ${project.bar}`} />

      <div className="p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{project.icon}</span>
            <div>
              <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
                {project.subtitle}
              </p>
              <h3 className="text-xl font-semibold text-white group-hover:text-accent-bright transition-colors">
                {project.title}
              </h3>
            </div>
          </div>
          {project.private && (
            <span className="font-mono text-[10px] px-2 py-1 rounded bg-zinc-900 text-zinc-500 border border-zinc-800 flex items-center gap-1">
              <LockClosedIcon className="h-3 w-3" />
              private
            </span>
          )}
        </div>

        <p className="text-zinc-400 text-sm leading-relaxed mb-6">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-zinc-900/80 text-zinc-500 border border-zinc-800"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="font-mono text-[11px] px-2.5 py-1 text-zinc-600">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-zinc-800/80">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-accent group-hover:text-accent-bright transition-colors">
            <ArrowTopRightOnSquareIcon className="h-4 w-4" />
            read_case_study()
          </span>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-600 hover:text-accent transition-colors"
            >
              <CodeBracketIcon className="h-3.5 w-3.5" />
              github
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
