import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useKonamiCode } from '../hooks/useKonamiCode';

const KonamiTerminal = () => {
  const [open, setOpen] = useState(false);

  const activate = useCallback(() => setOpen(true), []);
  useKonamiCode(activate);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/80" onClick={() => setOpen(false)} />
          <motion.div
            className="relative w-full max-w-md card-glass rounded-xl overflow-hidden"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900/50">
              <span className="font-mono text-xs text-accent">easter_egg.sh</span>
              <button onClick={() => setOpen(false)} className="text-zinc-500 hover:text-white">
                <XMarkIcon className="h-4 w-4" />
              </button>
            </div>
            <pre className="p-6 font-mono text-xs text-zinc-400 leading-relaxed">
{`> konami code accepted ✓

Hello, curious developer!

You found the hidden terminal.
Ayush builds backends that scale.

  stack:  Node.js · Python · Java
  status: open to opportunities
  email:  ayushk9451@gmail.com

> keep exploring_`}
              <span className="text-accent cursor-blink">▊</span>
            </pre>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default KonamiTerminal;
