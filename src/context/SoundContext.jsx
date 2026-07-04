import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const SoundContext = createContext(null);

const playClick = () => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 800;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.06);
  } catch {
    /* silent fail */
  }
};

export const SoundProvider = ({ children }) => {
  const [enabled, setEnabled] = useState(() => localStorage.getItem('portfolio-sound') === 'true');

  useEffect(() => {
    localStorage.setItem('portfolio-sound', String(enabled));
  }, [enabled]);

  const playKeySound = useCallback(() => {
    if (enabled) playClick();
  }, [enabled]);

  const toggle = useCallback(() => setEnabled((e) => !e), []);

  return (
    <SoundContext.Provider value={{ enabled, toggle, playKeySound }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => useContext(SoundContext);
