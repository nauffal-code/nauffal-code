import { PROFILE } from '../../data/portfolio';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'auto' | 'lg' | 'md' | 'sm';
  className?: string;
}

/**
 * Renders the preserved nauffal.code; / {n.code} / n; brand mark variants.
 * Uses <picture> for responsive auto mode so browsers download only the single
 * logo asset matching the active viewport width.
 */
export function BrandLogo({ variant = 'light', size = 'auto', className = '' }: BrandLogoProps) {
  const set = variant === 'dark' ? PROFILE.logos.dark : PROFILE.logos.light;

  if (size === 'lg') {
    return (
      <span className={`inline-flex h-9 w-[156px] shrink-0 items-center overflow-hidden ${className}`}>
        <img
          src={set.lg}
          alt="nauffal.code;"
          width={156}
          height={36}
          className="h-auto w-full object-contain"
          draggable={false}
        />
      </span>
    );
  }

  if (size === 'md') {
    return (
      <span className={`inline-flex h-9 w-[112px] shrink-0 items-center overflow-hidden ${className}`}>
        <img
          src={set.md}
          alt="{n.code}"
          width={112}
          height={36}
          className="h-auto w-full object-contain"
          draggable={false}
        />
      </span>
    );
  }

  if (size === 'sm') {
    return (
      <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden ${className}`}>
        <img
          src={set.sm}
          alt="n;"
          width={36}
          height={36}
          className="h-full w-full scale-110 object-contain"
          draggable={false}
        />
      </span>
    );
  }

  return (
    <picture className={`inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden sm:w-[112px] lg:w-[156px] ${className}`}>
      <source media="(min-width: 1024px)" srcSet={set.lg} />
      <source media="(min-width: 640px)" srcSet={set.md} />
      <img
        src={set.sm}
        alt="nauffal.code;"
        width={156}
        height={36}
        className="h-full w-full scale-110 object-contain sm:h-auto sm:scale-100"
        draggable={false}
      />
    </picture>
  );
}
