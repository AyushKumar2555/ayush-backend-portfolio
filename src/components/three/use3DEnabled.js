import { useState, useEffect } from 'react';

export function use3DEnabled() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    setEnabled(!prefersReduced && !isMobile);
  }, []);

  return enabled;
}
