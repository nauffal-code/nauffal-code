import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { BrandLogo } from './BrandLogo';

interface SiteHeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader({ currentPath, onNavigate }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // Subtle hysteresis avoids rapid toggling near the top threshold
      setIsScrolled((prev) => (prev ? y > 12 : y > 24));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    if (href === '/projects') {
      return (
        currentPath.startsWith('/projects') ||
        currentPath.startsWith('/sandbox') ||
        currentPath.startsWith('/invitations')
      );
    }
    return currentPath.startsWith(href);
  };

  const smoothTransition = 'duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]';

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-md transition-shadow ${smoothTransition} ${
        isScrolled
          ? 'shadow-[0_6px_24px_-8px_rgba(21,21,21,0.28)]'
          : 'shadow-none'
      }`}
    >
      {/* Full-bleed light surface + internal hairline (fades out cleanly on scroll) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[#fafafa]/95 transition-opacity ${smoothTransition} ${
          isScrolled ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="absolute inset-x-0 bottom-0 h-px bg-[#e4e6eb]" />
      </div>

      {/* Full-bleed dark surface + subtle dark edge (never leaks white underneath) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[#2a2d3e]/96 transition-opacity ${smoothTransition} ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="absolute inset-x-0 bottom-0 h-px bg-black/20" />
      </div>

      <div className="relative z-10 mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand mark with smooth dual-layer cross-fade */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          aria-label="Go to Naufal Rizky portfolio home"
          className="relative flex shrink-0 items-center whitespace-nowrap rounded-md focus-visible:outline-2"
        >
          <span
            aria-hidden="true"
            className={`inline-flex items-center transition-opacity ${smoothTransition} ${
              isScrolled ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <BrandLogo variant="light" size="auto" />
          </span>
          <span
            aria-hidden="true"
            className={`absolute inset-0 inline-flex items-center transition-opacity ${smoothTransition} ${
              isScrolled ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <BrandLogo variant="dark" size="auto" />
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                data-active={active ? 'true' : 'false'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.href);
                }}
                className={`nav-link-underline whitespace-nowrap shrink-0 text-sm font-medium transition-colors ${smoothTransition} ${
                  isScrolled
                    ? active
                      ? 'text-white'
                      : 'text-white/80 hover:text-white'
                    : active
                      ? 'text-[#0a66c2]'
                      : 'text-[#555b6e] hover:text-[#151515]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvDownloadName}
            className={`hidden items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#0a66c2] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 md:inline-flex ${
              isScrolled ? 'hover:bg-[#1976d2]' : 'hover:bg-[#084e96]'
            }`}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-[color,background-color,border-color] ${smoothTransition} md:hidden ${
              isScrolled
                ? 'border-white/20 text-white hover:bg-white/10'
                : 'border-[#e4e6eb] text-[#151515] hover:bg-[#f6f3f4]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`relative z-10 px-5 pb-5 pt-3 transition-colors ${smoothTransition} md:hidden ${
            isScrolled ? 'text-white' : 'text-[#151515]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-colors ${smoothTransition} ${
              isScrolled ? 'bg-white/10' : 'bg-[#e4e6eb]'
            }`}
          />
          <div className="relative z-10 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate(link.href);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${smoothTransition} ${
                    isScrolled
                      ? active
                        ? 'bg-white/10 text-white'
                        : 'text-white/80 hover:bg-white/5 hover:text-white'
                      : active
                        ? 'bg-[#0a66c2]/8 text-[#0a66c2]'
                        : 'text-[#151515] hover:bg-[#f6f3f4]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0a66c2] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084e96]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
