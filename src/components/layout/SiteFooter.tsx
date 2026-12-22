import { ArrowUp, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { BrandLogo } from './BrandLogo';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

const EXPLORE_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
] as const;

const WORK_LINKS = [
  { href: '/projects?category=flagship', label: 'Selected Work' },
  { href: '/projects?category=invitation', label: 'Wedding Invitations' },
  { href: '/projects?category=sandbox', label: 'Sandbox' },
] as const;

const SOCIAL_LINKS = [
  { href: PROFILE.socials.github, label: 'GitHub', ariaLabel: 'GitHub profile (nauffal-rizky)' },
  { href: PROFILE.socials.linkedin, label: 'LinkedIn', ariaLabel: 'LinkedIn profile (Naufal Rizky)' },
  { href: PROFILE.socials.instagram, label: 'Instagram', ariaLabel: 'Instagram @2econd.code' },
  { href: PROFILE.socials.tiktok, label: 'TikTok', ariaLabel: 'TikTok @2econd.code' },
] as const;

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#1f2230] text-[#fafafa]">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 lg:pb-12 lg:pt-20">
        {/* Main Editorial Footer Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="Back to home"
              className="w-fit"
            >
              <BrandLogo variant="dark" size="lg" />
            </a>

            <p className="max-w-[38ch] text-sm leading-relaxed text-white/75">
              Full-Stack Web Developer building clean, maintainable interfaces and
              database-driven web applications for teams and independent clients.
            </p>

            <div className="flex flex-col gap-1 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label={`Email Naufal Rizky at ${PROFILE.email}`}
                className="w-fit font-medium text-white transition-colors duration-150 hover:text-[#86d1a8]"
              >
                {PROFILE.email}
              </a>
              <span className="text-xs text-white/60">{PROFILE.location}</span>
            </div>
          </div>

          {/* Structured Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:gap-10">
            <nav aria-label="Footer navigation">
              <h2 className="text-xs font-semibold text-white/60">Explore</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.href);
                      }}
                      className="inline-flex min-h-[28px] items-center whitespace-nowrap text-white/85 transition-colors duration-150 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Portfolio sections">
              <h2 className="text-xs font-semibold text-white/60">Work</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {WORK_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.href);
                      }}
                      className="inline-flex min-h-[28px] items-center whitespace-nowrap text-white/85 transition-colors duration-150 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvDownloadName}
                    className="inline-flex min-h-[28px] items-center gap-1.5 whitespace-nowrap text-white/85 transition-colors duration-150 hover:text-[#86d1a8]"
                  >
                    <span>Download CV</span>
                    <Download className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs font-semibold text-white/60">Connect</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-1">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.ariaLabel}
                      className="group inline-flex min-h-[28px] items-center gap-1 whitespace-nowrap text-white/85 transition-colors duration-150 hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-white/50 transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] group-hover:text-[#86d1a8]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Quiet Baseline Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>
              &copy; {year} {PROFILE.fullName} <span aria-hidden="true">·</span> {PROFILE.brandName}
            </p>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy');
              }}
              className="whitespace-nowrap text-white/75 underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-white/70"
            >
              Privacy
            </a>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex min-h-[36px] w-fit items-center gap-1.5 whitespace-nowrap font-medium text-white/80 transition-colors duration-150 hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
