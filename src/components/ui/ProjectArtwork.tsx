import { useState } from 'react';
import { Code2 } from 'lucide-react';

interface ProjectArtworkProps {
  src?: string;
  alt: string;
  title: string;
  accentColor?: string;
  aspectClassName?: string;
  className?: string;
}

export function ProjectArtwork({
  src,
  alt,
  title,
  accentColor = '#0a66c2',
  aspectClassName = 'aspect-[16/10]',
  className = '',
}: ProjectArtworkProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden bg-[#f6f3f4] ${aspectClassName} ${className}`}
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(${accentColor} 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative flex flex-col items-center gap-2 px-6 text-center">
          <span
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#2a2d3e] border border-[#e4e6eb]"
            style={{ color: accentColor }}
          >
            <Code2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-heading text-sm font-semibold text-[#2a2d3e]">{title}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-[#f6f3f4] ${aspectClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
