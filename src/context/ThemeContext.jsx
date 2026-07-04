import { createContext, useContext, useEffect, useState } from 'react';

const themes = {
  emerald: { accent: '#10b981', bright: '#34d399', rgb: '16, 185, 129' },
  cyan: { accent: '#06b6d4', bright: '#22d3ee', rgb: '6, 182, 212' },
  violet: { accent: '#8b5cf6', bright: '#a78bfa', rgb: '139, 92, 246' },
};

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'emerald');

  useEffect(() => {
    const t = themes[theme] || themes.emerald;
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.setProperty('--accent', t.accent);
    document.documentElement.style.setProperty('--accent-bright', t.bright);
    document.documentElement.style.setProperty('--accent-rgb', t.rgb);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: Object.keys(themes) }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
