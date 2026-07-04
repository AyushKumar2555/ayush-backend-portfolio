import { useTheme } from '../context/ThemeContext';

const themeLabels = { emerald: 'EM', cyan: 'CY', violet: 'VI' };

const ThemePicker = () => {
  const { theme, setTheme, themes } = useTheme();

  return (
    <div className="flex items-center gap-1 p-1 rounded-lg border border-zinc-800 bg-zinc-900/50">
      {themes.map((t) => (
        <button
          key={t}
          onClick={() => setTheme(t)}
          title={`${t} theme`}
          className={`font-mono text-[10px] px-2 py-1 rounded transition-all ${
            theme === t
              ? 'bg-accent/20 text-accent border border-accent/30'
              : 'text-zinc-600 hover:text-zinc-400'
          }`}
        >
          {themeLabels[t]}
        </button>
      ))}
    </div>
  );
};

export default ThemePicker;
