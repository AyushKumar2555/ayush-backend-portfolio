import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BOOT_LINES = [
  { text: '> booting ayush.dev...', delay: 0 },
  { text: '> loading kernel modules', delay: 400 },
  { text: '> initializing Node.js runtime v20', delay: 800 },
  { text: '> connecting Redis... OK', delay: 1200 },
  { text: '> connecting Elasticsearch... OK', delay: 1500 },
  { text: '> mounting BullMQ workers', delay: 1800 },
  { text: '> starting Express API on :5000', delay: 2100 },
  { text: '> all systems operational ✓', delay: 2500 },
];

const STORAGE_KEY = 'portfolio-boot-seen';

const PageLoader = ({ onComplete }) => {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem(STORAGE_KEY));
  const [lines, setLines] = useState([]);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    BOOT_LINES.forEach(({ text, delay }) => {
      setTimeout(() => setLines((prev) => [...prev, text]), delay);
    });

    const done = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, '1');
      setVisible(false);
      onComplete?.();
    }, 3200);

    return () => clearTimeout(done);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full max-w-lg px-8">
            <p className="font-mono text-accent text-sm mb-6">ayush@portfolio ~ boot sequence</p>
            <div className="space-y-1.5 min-h-[200px]">
              {lines.map((line, i) => (
                <motion.p
                  key={i}
                  className="font-mono text-xs text-zinc-400"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {line}
                </motion.p>
              ))}
              <span className="font-mono text-xs text-accent cursor-blink inline-block">▊</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
