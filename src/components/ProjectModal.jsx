import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, CodeBracketIcon, LockClosedIcon } from '@heroicons/react/24/outline';
import MagneticButton from './MagneticButton';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;
  const cs = project.caseStudy;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

        <motion.div
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto card-glass rounded-xl glow-accent"
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.3 }}
        >
          <div className={`h-1 bg-gradient-to-r ${project.bar}`} />

          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{project.icon}</span>
                <div>
                  <p className="font-mono text-[10px] text-zinc-500 uppercase">{project.subtitle}</p>
                  <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                  {cs?.role && (
                    <p className="font-mono text-xs text-accent mt-1">{cs.role}</p>
                  )}
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-zinc-500 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
                aria-label="Close"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>

            {cs && (
              <div className="space-y-6 mb-8">
                <div>
                  <p className="font-mono text-[10px] text-accent uppercase mb-2">// problem</p>
                  <p className="text-zinc-400 text-sm leading-relaxed">{cs.problem}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-accent uppercase mb-2">// solution</p>
                  <p className="text-zinc-400 text-sm leading-relaxed">{cs.solution}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-accent uppercase mb-2">// architecture</p>
                  <pre className="font-mono text-xs text-zinc-500 bg-zinc-900/80 border border-zinc-800 rounded-lg p-4 whitespace-pre-wrap leading-relaxed">
                    {cs.architecture}
                  </pre>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-accent uppercase mb-2">// highlights</p>
                  <ul className="space-y-2">
                    {cs.highlights.map((h, i) => (
                      <li key={i} className="flex gap-2 text-sm text-zinc-400">
                        <span className="text-accent font-mono">→</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                {(cs.localRun || cs.cicd) && (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {cs.localRun && (
                      <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                        <p className="font-mono text-[10px] text-accent uppercase mb-1">// run locally</p>
                        <p className="font-mono text-xs text-zinc-400">{cs.localRun}</p>
                      </div>
                    )}
                    {cs.cicd && (
                      <div className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800">
                        <p className="font-mono text-[10px] text-accent uppercase mb-1">// ci/cd</p>
                        <p className="font-mono text-xs text-zinc-400">{cs.cicd}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-8">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-500 border border-zinc-800"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4 pt-6 border-t border-zinc-800">
              {project.githubUrl ? (
                <MagneticButton>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-black font-semibold rounded-lg text-sm hover:opacity-90 transition-opacity"
                  >
                    <CodeBracketIcon className="h-4 w-4" />
                    View on GitHub
                  </a>
                </MagneticButton>
              ) : (
                <span className="font-mono text-xs text-zinc-600 flex items-center gap-2">
                  <LockClosedIcon className="h-4 w-4" />
                  Private professional project
                </span>
              )}
              <button
                onClick={onClose}
                className="font-mono text-xs text-zinc-500 hover:text-white px-4 py-2.5 border border-zinc-800 rounded-lg transition-colors"
              >
                close()
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectModal;
