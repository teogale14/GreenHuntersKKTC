import { OFFICIAL_LOGO } from '../data/collection';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const dimensionClass =
    size === 'sm'
      ? 'h-9 w-9'
      : size === 'lg'
        ? 'h-20 w-20 sm:h-24 sm:w-24'
        : size === 'xl'
          ? 'h-48 w-48 sm:h-60 sm:w-60 lg:h-68 lg:w-68'
          : 'h-12 w-12';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${dimensionClass} ${className}`}
    >
      <img
        src={OFFICIAL_LOGO}
        alt="GREENHUNTERS official emblem"
        referrerPolicy="no-referrer"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(20,23,21,0.22)]"
      />
    </span>
  );
}
