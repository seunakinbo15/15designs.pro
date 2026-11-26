import { useApp } from '../context/AppContext';

interface BrandMarkProps {
  size?: 'sm' | 'md';
  showWordmark?: boolean;
}

export function BrandMark({ size = 'md', showWordmark = true }: BrandMarkProps) {
  const { theme } = useApp();

  // Official uploaded 15Designs SVG marks:
  // - Dark mode: Black 15 on Electric Yellow (#FFFF00) for unmistakable clarity on Obsidian (#0B0B0D)
  // - Light mode: White 15 on Deep Black (#000000) for crisp editorial contrast on Off-White (#F8F8F6)
  const logoSrc =
    theme === 'dark'
      ? '/assets/aistudio/1_f63e5695.svg'
      : '/assets/aistudio/3_9b268bb1.svg';

  const imgDim = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8 sm:h-9 sm:w-9';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <img
        src={logoSrc}
        alt="15Designs logo"
        className={`${imgDim} block shrink-0 rounded-[2px] object-contain ring-1 ring-black/10 dark:ring-white/10`}
        width={36}
        height={36}
      />
      {showWordmark && (
        <span className="font-display text-[1.125rem] sm:text-[1.25rem] font-extrabold tracking-[-0.04em] text-[#0E0E11] dark:text-white leading-none">
          15Designs
        </span>
      )}
    </span>
  );
}
