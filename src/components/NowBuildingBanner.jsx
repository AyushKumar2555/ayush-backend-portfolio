import { nowBuilding } from '../data/projects';

const NowBuildingBanner = () => {
  const items = nowBuilding.map((p) => `${p.name} (${p.stack})`).join('  ·  ');

  return (
    <div className="fixed top-0 left-0 right-0 z-[45] bg-zinc-950/90 border-b border-zinc-800/80 backdrop-blur-sm overflow-hidden">
      <div className="flex items-center h-8">
        <span className="shrink-0 font-mono text-[10px] text-accent px-4 border-r border-zinc-800 bg-accent/5">
          NOW BUILDING
        </span>
        <div className="overflow-hidden flex-1">
          <p className="font-mono text-[10px] text-zinc-500 whitespace-nowrap animate-marquee inline-block">
            {items}&nbsp;&nbsp;&nbsp;{items}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NowBuildingBanner;
