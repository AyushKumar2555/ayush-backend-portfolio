import { useState, useEffect } from 'react';
import { Bars3Icon, XMarkIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { RESUME_PATH } from '../data/projects';
import ThemePicker from './ThemePicker';
import SoundToggle from './SoundToggle';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 border-b top-8 ${
        scrolled
          ? 'bg-[#050505]/90 backdrop-blur-xl border-zinc-800/80'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <a href="#home" className="font-mono text-sm group">
            <span className="text-accent">~/</span>
            <span className="text-white group-hover:text-accent-bright transition-colors">ayush</span>
          </a>

          <div className="hidden md:flex items-center gap-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="font-mono text-sm text-zinc-400 hover:text-accent transition-colors"
              >
                {item.name.toLowerCase()}
              </a>
            ))}
            <ThemePicker />
            <SoundToggle />
            <a
              href={RESUME_PATH}
              download="Ayush_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs bg-accent/10 text-accent border border-accent/30 rounded-md hover:bg-accent/20 transition-all"
            >
              <ArrowDownTrayIcon className="h-3.5 w-3.5" />
              resume.pdf
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <ThemePicker />
            <SoundToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-zinc-400 hover:text-white"
              aria-label="Toggle menu"
            >
              {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-zinc-800">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="font-mono text-sm text-zinc-400 hover:text-accent px-2 py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name.toLowerCase()}
                </a>
              ))}
              <a
                href={RESUME_PATH}
                download="Ayush_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-3 font-mono text-xs text-accent border border-accent/30 rounded-md mt-2"
                onClick={() => setIsOpen(false)}
              >
                <ArrowDownTrayIcon className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
