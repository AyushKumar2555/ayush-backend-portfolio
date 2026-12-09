import { ArrowUpIcon } from '@heroicons/react/24/outline';
import { RESUME_PATH } from '../data/projects';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/AyushKumar2555' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ayush-kumar-2b5064228/' },
  { name: 'Email', href: 'mailto:ayushk9451@gmail.com' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-zinc-900 bg-[#030303]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-10">
          <div>
            <a href="#home" className="font-mono text-sm">
              <span className="text-emerald-400">~/</span>
              <span className="text-white">ayush.dev</span>
            </a>
            <p className="text-zinc-500 text-sm mt-2 max-w-sm">
              Backend Software Engineer · API Gateway · Redis · AWS
            </p>
          </div>

          <div className="flex flex-wrap gap-6 font-mono text-xs text-zinc-500">
            {['about', 'experience', 'projects', 'contact'].map((item) => (
              <a key={item} href={`#${item}`} className="hover:text-emerald-400 transition-colors">
                {item}
              </a>
            ))}
            <a href={RESUME_PATH} download className="hover:text-emerald-400 transition-colors">
              resume
            </a>
          </div>

          <div className="flex gap-3">
            {socialLinks.map(({ name, href }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-emerald-400 hover:border-emerald-500/30 transition-all font-mono text-[10px]"
                title={name}
              >
                {name[0]}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-zinc-900">
          <p className="font-mono text-xs text-zinc-600">
            © {currentYear} Ayush Kumar · built with React + Vite
          </p>
          <a
            href="#home"
            className="p-2 rounded-lg border border-zinc-800 text-zinc-500 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
            aria-label="Back to top"
          >
            <ArrowUpIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
