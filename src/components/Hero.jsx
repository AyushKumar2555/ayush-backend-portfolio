import { lazy, Suspense } from 'react';
import { ArrowDownTrayIcon, CodeBracketIcon } from '@heroicons/react/24/outline';
import { RESUME_PATH } from '../data/projects';
import TypingRole from './TypingRole';
import SystemsStatus from './SystemsStatus';
import GitHubWidget from './GitHubWidget';
import MagneticButton from './MagneticButton';

const HeroScene = lazy(() => import('./three/HeroScene'));

const ROLES = ['Backend Engineer', 'Node.js Dev', 'API Builder'];
const stackItems = ['Node.js', 'Python', 'Redis', 'FastAPI', 'Prometheus', 'AWS EC2'];



const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-28">
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 w-full">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-xs text-accent">status: available</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] mb-2 tracking-tight min-h-[2.6em] md:min-h-[1.4em]">
              <TypingRole roles={ROLES} />
            </h1>
            <p className="text-xl md:text-2xl text-zinc-500 font-medium mb-6">
              building at{' '}
              <span className="text-zinc-300">scale</span>
            </p>

            <p className="text-lg text-zinc-400 leading-relaxed mb-4 max-w-lg">
              I'm <span className="text-white font-medium">Ayush Kumar</span> — a Software Engineer
              at TecDune Services specializing in REST APIs, microservices, async pipelines, and
              data systems with Node.js, Python, and Java.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {stackItems.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-3 py-1.5 rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-10 lg:mb-0">
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-black font-semibold rounded-lg hover:opacity-90 transition-all shadow-[0_0_24px_rgba(var(--accent-rgb),0.25)]"
                >
                  View Projects
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href={RESUME_PATH}
                  download="Ayush_Kumar_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-sm text-accent border border-accent/30 rounded-lg hover:bg-accent/10 transition-all"
                >
                  <ArrowDownTrayIcon className="h-4 w-4" />
                  Download Resume
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="https://github.com/AyushKumar2555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-sm text-zinc-400 border border-zinc-800 rounded-lg hover:border-zinc-600 hover:text-white transition-all"
                >
                  <CodeBracketIcon className="h-4 w-4" />
                  GitHub
                </a>
              </MagneticButton>
            </div>

            <div className="lg:hidden space-y-4 mt-8">
              <SystemsStatus />
              <GitHubWidget />
            </div>
          </div>

          <div className="animate-fade-in hidden lg:flex flex-col gap-4" style={{ animationDelay: '0.15s' }}>
            <div className="card-glass rounded-xl overflow-hidden glow-emerald">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800 bg-zinc-900/50">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="font-mono text-xs text-zinc-500 ml-2">server.ts</span>
              </div>
              <pre className="p-5 font-mono text-xs leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-zinc-500">{'// ayush@tecdune ~ backend'}</span>
                  {'\n'}
                  <span className="text-violet-400">const</span>{' '}
                  <span className="text-white">role</span>{' '}
                  <span className="text-violet-400">=</span>{' '}
                  <span className="text-amber-300">"Software Engineer"</span>
                  <span className="text-zinc-500">;</span>
                  {'\n'}
                  <span className="text-violet-400">await</span>{' '}
                  <span className="text-cyan-300">deploy</span>
                  <span className="text-emerald-400">(</span>
                  <span className="text-amber-300">"microservices"</span>
                  <span className="text-emerald-400">)</span>
                  <span className="text-zinc-500">;</span>
                  <span className="cursor-blink text-emerald-400">▊</span>
                </code>
              </pre>
            </div>
            <SystemsStatus />
            <GitHubWidget />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
