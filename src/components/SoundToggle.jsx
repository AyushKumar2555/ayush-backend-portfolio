import { SpeakerWaveIcon, SpeakerXMarkIcon } from '@heroicons/react/24/outline';
import { useSound } from '../context/SoundContext';

const SoundToggle = () => {
  const { enabled, toggle } = useSound();

  return (
    <button
      onClick={toggle}
      title={enabled ? 'Disable keyboard sounds' : 'Enable keyboard sounds'}
      className={`p-2 rounded-lg border transition-all ${
        enabled
          ? 'border-accent/30 text-accent bg-accent/10'
          : 'border-zinc-800 text-zinc-600 hover:text-zinc-400'
      }`}
      aria-label="Toggle sound"
    >
      {enabled ? <SpeakerWaveIcon className="h-4 w-4" /> : <SpeakerXMarkIcon className="h-4 w-4" />}
    </button>
  );
};

export default SoundToggle;
