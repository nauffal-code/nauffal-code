import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Download } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface ClosingCtaSectionProps {
  onNavigate: (path: string) => void;
}

export function ClosingCtaSection({ onNavigate }: ClosingCtaSectionProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToServices = () => {
    const el = document.getElementById('services-heading');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onNavigate('/');
    }
  };

  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="bg-[#2a2d3e] text-white"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        {/* Editorial Statement + Direct Email */}
        <div className="grid gap-10 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-14">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-white/75">
              {PROFILE.availability}
            </p>
            <h2
              id="closing-cta-heading"
              className="mt-4 text-[clamp(2.1rem,4.4vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white [text-wrap:balance]"
            >
              Hiring a developer or planning a{' '}
              <span className="font-editorial font-normal italic text-[#86d1a8]">
                project?
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:col-span-4 lg:items-end">
            <span className="text-xs font-medium text-white/65">Direct email</span>
            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-heading text-lg font-semibold tracking-tight text-white transition-colors duration-150 hover:text-[#86d1a8] sm:text-xl"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email address copied' : `Copy email address ${PROFILE.email}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white/80 transition-colors duration-150 hover:border-white/45 hover:bg-white/10 hover:text-white"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#86d1a8]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <span
              role="status"
              aria-live="polite"
              className="min-h-[16px] text-xs font-medium text-[#86d1a8]"
            >
              {copied ? 'Copied to clipboard' : ''}
            </span>
          </div>
        </div>

        {/* Dual-Audience Pathways */}
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:gap-16">
          {/* Path 01: Hiring Teams */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-lg font-light text-[#86d1a8] tabular-nums">
                  01
                </span>
                <h3 className="text-lg font-bold tracking-tight text-white">
                  For Hiring Teams
                </h3>
              </div>
              <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-white/75">
                Looking for a dependable intern or junior full-stack developer for your
                product or engineering team? Review my CV and recent roles.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvDownloadName}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/60 hover:bg-white/10"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>
              <a
                href="/experience"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/experience');
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-white/85 transition-colors duration-150 hover:text-white"
              >
                <span>View Experience</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Path 02: Freelance Clients */}
          <div className="flex flex-col justify-between border-t border-white/15 pt-10 md:border-l md:border-t-0 md:pl-10 md:pt-0 lg:pl-16">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-lg font-light text-[#86d1a8] tabular-nums">
                  02
                </span>
                <h3 className="text-lg font-bold tracking-tight text-white">
                  For Freelance Clients
                </h3>
              </div>
              <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-white/75">
                Planning a custom web application, portfolio, or responsive front-end build?
                Share your scope and I will reply with clear next steps.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0a66c2] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1976d2]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={scrollToServices}
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-white/85 transition-colors duration-150 hover:text-white"
              >
                <span>Browse Services</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
