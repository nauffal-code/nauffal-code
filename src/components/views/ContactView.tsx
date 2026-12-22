import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { PROFILE, SERVICES } from '../../data/portfolio';
import type { InquiryType } from '../../types/portfolio';
import { inquirySchema } from '../../utils/validators';

interface ContactViewProps {
  initialService?: string | null;
}

export function ContactView({ initialService }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('freelance');
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService && SERVICES.some((s) => s.key === initialService) ? [initialService] : [],
  );
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [fallbackEmail, setFallbackEmail] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    message: string;
    note?: string;
    emailDelivered: boolean;
    whatsappAvailable: boolean;
    whatsappToken?: string;
  } | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [waStatus, setWaStatus] = useState<string | null>(null);
  const [waLoading, setWaLoading] = useState(false);
  const [waReadyUrl, setWaReadyUrl] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const inquiryGroupRef = useRef<HTMLDivElement | null>(null);
  const inquiryRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [inquiryIndicator, setInquiryIndicator] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    initialized: boolean;
    animate: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, initialized: false, animate: false });

  const updateInquiryIndicator = useCallback(() => {
    const activeEl = inquiryRefs.current[inquiryType];
    if (!activeEl) return;
    const nextLeft = activeEl.offsetLeft;
    const nextTop = activeEl.offsetTop;
    const nextWidth = activeEl.offsetWidth;
    const nextHeight = activeEl.offsetHeight;
    setInquiryIndicator((prev) => {
      if (
        prev.initialized &&
        prev.left === nextLeft &&
        prev.top === nextTop &&
        prev.width === nextWidth &&
        prev.height === nextHeight
      ) {
        return prev;
      }
      return {
        left: nextLeft,
        top: nextTop,
        width: nextWidth,
        height: nextHeight,
        initialized: true,
        animate: prev.initialized ? prev.animate : false,
      };
    });
  }, [inquiryType]);

  useLayoutEffect(() => {
    if (submitResult) {
      setInquiryIndicator((prev) =>
        prev.initialized || prev.animate
          ? { ...prev, initialized: false, animate: false }
          : prev,
      );
      return;
    }
    updateInquiryIndicator();
  }, [submitResult, updateInquiryIndicator]);

  useLayoutEffect(() => {
    if (!inquiryIndicator.initialized || inquiryIndicator.animate) return;
    const rafId = requestAnimationFrame(() => {
      setInquiryIndicator((prev) => (prev.animate ? prev : { ...prev, animate: true }));
    });
    return () => cancelAnimationFrame(rafId);
  }, [inquiryIndicator.initialized, inquiryIndicator.animate]);

  useLayoutEffect(() => {
    if (submitResult) return;
    const groupEl = inquiryGroupRef.current;
    if (!groupEl) return;

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateInquiryIndicator) : null;
    observer?.observe(groupEl);
    window.addEventListener('resize', updateInquiryIndicator);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) updateInquiryIndicator();
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('resize', updateInquiryIndicator);
    };
  }, [submitResult, updateInquiryIndicator]);

  useEffect(() => {
    if (initialService && SERVICES.some((s) => s.key === initialService)) {
      setSelectedServices((prev) =>
        prev.includes(initialService) ? prev : [...prev, initialService],
      );
      setInquiryType('freelance');
    }
  }, [initialService]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const toggleService = (key: string) => {
    setSelectedServices((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFocusForm = () => {
    const input = nameInputRef.current;
    if (!input) return;
    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => input.focus({ preventScroll: true }), 180);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');
    setFallbackEmail(null);
    setFieldErrors({});
    setSubmitResult(null);
    setWaStatus(null);
    setWaReadyUrl(null);

    const payload = {
      name,
      email,
      phone,
      company,
      inquiryType,
      services: selectedServices,
      message,
      website: honeypot,
    };

    const parsed = inquirySchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setFormError('Please check the highlighted fields before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json();

      if (!res.ok) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        if (typeof json.fallbackEmail === 'string') setFallbackEmail(json.fallbackEmail);
        setFormError(json.error || 'Could not send your inquiry. Please try again.');
        return;
      }

      setSubmitResult({
        message: json.message || 'Thank you — your inquiry has been received.',
        note: json.note,
        emailDelivered: Boolean(json.emailDelivered),
        whatsappAvailable: Boolean(json.whatsappAvailable && json.whatsappToken),
        whatsappToken: typeof json.whatsappToken === 'string' ? json.whatsappToken : undefined,
      });
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
      setSelectedServices([]);
      setHoneypot('');
    } catch {
      setFormError('Network error while submitting your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Token-gated WhatsApp handoff: only available after a validated form submission.
  const handleWhatsAppHandoff = async () => {
    if (!submitResult?.whatsappToken) return;
    setWaLoading(true);
    setWaStatus(null);
    setWaReadyUrl(null);
    try {
      const res = await fetch('/api/contact/whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: submitResult.whatsappToken,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setWaStatus(json.error || 'Unable to prepare WhatsApp chat right now.');
        return;
      }
      if (!json.configured) {
        setWaStatus(json.message);
        return;
      }
      setWaReadyUrl(json.url);
    } catch {
      setWaStatus('Unable to reach server for WhatsApp handoff. Please email directly.');
    } finally {
      setWaLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#2f855a]">Contact</p>
        <h1 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[#2a2d3e]">
          Let&apos;s Work Together
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#555b6e]">
          Whether you are hiring for a software development role or scoping a web project,
          send a message below and I will get back to you promptly.
        </p>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        {/* Left: Minimalist Numbered Direct Channels Directory */}
        <aside className="lg:col-span-4">
          <div className="divide-y divide-[#e4e6eb] border-y border-[#e4e6eb]">
            {/* 01 — Direct Email */}
            <section aria-labelledby="contact-email-heading" className="py-7">
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-sm font-light text-[#2f855a] tabular-nums">
                  01
                </span>
                <h2
                  id="contact-email-heading"
                  className="font-heading text-base font-bold tracking-tight text-[#2a2d3e]"
                >
                  Direct Email
                </h2>
              </div>

              <p className="mt-2 font-editorial text-[16px] italic text-[#2f855a]">
                Recruiters, formal roles &amp; detailed project briefs.
              </p>

              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-4 block break-all font-heading text-lg font-bold tracking-tight text-[#2a2d3e] transition-colors duration-150 hover:text-[#0a66c2]"
              >
                {PROFILE.email}
              </a>

              <div className="mt-3.5 flex items-center gap-5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold transition-colors duration-150 ${
                    copiedEmail
                      ? 'text-[#2f855a]'
                      : 'text-[#555b6e] hover:text-[#0a66c2]'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#0a66c2] transition-colors duration-150 hover:text-[#084e96]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open mail app</span>
                </a>
              </div>
            </section>

            {/* 02 — Privacy-Gated WhatsApp Handoff */}
            <section aria-labelledby="contact-wa-heading" className="py-7">
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-sm font-light text-[#2f855a] tabular-nums">
                  02
                </span>
                <h2
                  id="contact-wa-heading"
                  className="font-heading text-base font-bold tracking-tight text-[#2a2d3e]"
                >
                  WhatsApp Chat
                </h2>
              </div>

              <p className="mt-2.5 max-w-[34ch] text-sm leading-relaxed text-[#555b6e]">
                To prevent automated scraping, WhatsApp details unlock only after you send
                the contact form.
              </p>

              <button
                type="button"
                onClick={handleFocusForm}
                className="group mt-5 inline-flex min-h-[42px] w-full items-center justify-between gap-3 rounded-lg border border-[#2a2d3e]/18 bg-white px-4 py-2.5 text-sm font-semibold text-[#2a2d3e] transition-colors duration-200 hover:border-[#2f855a] hover:text-[#2f855a]"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Submit the form to unlock</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#555b6e] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2f855a]"
                  aria-hidden="true"
                />
              </button>
            </section>

            {/* 03 — Profiles & Socials Directory */}
            <section aria-labelledby="contact-socials-heading" className="pt-7">
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-sm font-light text-[#2f855a] tabular-nums">
                  03
                </span>
                <h2
                  id="contact-socials-heading"
                  className="font-heading text-base font-bold tracking-tight text-[#2a2d3e]"
                >
                  Profiles &amp; Socials
                </h2>
              </div>

              <ul className="mt-4 divide-y divide-[#e4e6eb] border-t border-[#e4e6eb]">
                {[
                  {
                    label: 'LinkedIn',
                    handle: 'Naufal Rizky',
                    href: PROFILE.socials.linkedin,
                  },
                  {
                    label: 'GitHub',
                    handle: 'nauffal-rizky',
                    href: PROFILE.socials.github,
                  },
                  {
                    label: 'Instagram',
                    handle: '@2econd.code',
                    href: PROFILE.socials.instagram,
                  },
                  {
                    label: 'TikTok',
                    handle: '@2econd.code',
                    href: PROFILE.socials.tiktok,
                  },
                ].map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[48px] items-center justify-between gap-4 py-3 text-sm transition-colors duration-150"
                    >
                      <span className="grid flex-1 grid-cols-1 items-baseline sm:grid-cols-[88px_1fr] sm:gap-x-3">
                        <span className="font-heading font-semibold text-[#2a2d3e] transition-colors duration-150 group-hover:text-[#0a66c2]">
                          {social.label}
                        </span>
                        <span className="text-xs text-[#555b6e]">{social.handle}</span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#555b6e]/70 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a66c2]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </aside>

        {/* Right: Validated Inquiry Form */}
        <div className="lg:col-span-8">
          <div className="rounded-xl border border-[#e4e6eb] bg-white p-6 sm:p-8">
            {submitResult ? (
              <div className="py-8 text-center" role="status">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2f855a]/10 text-[#2f855a]">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-2xl font-bold text-[#2a2d3e]">Inquiry Received</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#555b6e]">
                  {submitResult.message}
                </p>
                {submitResult.note && (
                  <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#555b6e]">
                    {submitResult.note}
                  </p>
                )}

                {submitResult.whatsappAvailable && submitResult.whatsappToken && (
                  <div className="mx-auto mt-6 max-w-sm border-t border-[#e4e6eb] pt-5">
                    <p className="text-xs text-[#555b6e]">
                      Prefer a quicker follow-up? Your WhatsApp link is unlocked for 15 minutes.
                    </p>
                    <button
                      type="button"
                      onClick={handleWhatsAppHandoff}
                      disabled={waLoading}
                      className="group mt-3 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#2f855a]/35 bg-[#2f855a]/[0.05] px-5 py-2 text-sm font-semibold text-[#2f855a] transition-colors hover:border-[#2f855a] hover:bg-[#2f855a]/10 disabled:opacity-60"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>{waLoading ? 'Preparing...' : 'Continue on WhatsApp'}</span>
                    </button>

                    {waReadyUrl && (
                      <div className="mt-3 rounded-lg border border-[#2f855a]/30 bg-[#2f855a]/[0.04] p-3.5 text-sm">
                        <p className="text-[#2a2d3e]">Your WhatsApp message is ready.</p>
                        <a
                          href={waReadyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group mt-1.5 inline-flex items-center gap-1 font-semibold text-[#2f855a] transition-colors hover:text-[#236946]"
                        >
                          <span>Open WhatsApp Chat</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    )}

                    {waStatus && (
                      <p role="alert" className="mt-3 text-xs leading-relaxed text-[#555b6e]">
                        {waStatus}
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setSubmitResult(null);
                    setWaReadyUrl(null);
                    setWaStatus(null);
                  }}
                  className="mt-6 inline-flex min-h-[42px] items-center rounded-lg border border-[#e4e6eb] px-5 py-2 text-sm font-semibold text-[#2a2d3e] transition-colors hover:border-[#2a2d3e]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Inquiry Type Segmented Control */}
                <div>
                  <span className="block text-sm font-semibold text-[#2a2d3e]">
                    Inquiry Type
                  </span>
                  <div
                    ref={inquiryGroupRef}
                    role="group"
                    aria-label="Inquiry type"
                    className="relative mt-2 inline-flex flex-wrap gap-1 rounded-lg bg-[#f6f3f4] p-1"
                  >
                    {inquiryIndicator.initialized && (
                      <span
                        aria-hidden="true"
                        data-inquiry-indicator="true"
                        className={`pointer-events-none absolute left-0 top-0 rounded-md bg-white shadow-sm ${
                          inquiryIndicator.animate
                            ? 'transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]'
                            : 'transition-none'
                        }`}
                        style={{
                          width: `${inquiryIndicator.width}px`,
                          height: `${inquiryIndicator.height}px`,
                          transform: `translate3d(${inquiryIndicator.left}px, ${inquiryIndicator.top}px, 0)`,
                        }}
                      />
                    )}
                    {(
                      [
                        { value: 'freelance', label: 'Freelance Project' },
                        { value: 'hiring', label: 'Job / Internship' },
                        { value: 'general', label: 'General' },
                      ] as const
                    ).map((opt) => {
                      const active = inquiryType === opt.value;
                      return (
                        <button
                          key={opt.value}
                          ref={(el) => {
                            inquiryRefs.current[opt.value] = el;
                          }}
                          type="button"
                          onClick={() => setInquiryType(opt.value)}
                          aria-pressed={active}
                          className={`relative z-10 min-h-[38px] whitespace-nowrap rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                            active
                              ? `${!inquiryIndicator.initialized ? 'bg-white shadow-sm ' : ''}text-[#2a2d3e]`
                              : 'text-[#555b6e] hover:text-[#151515]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Silent honeypot field (hidden from real users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-[#2a2d3e]">
                      Name <span className="text-[#c53030]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#e4e6eb] bg-[#fafafa] px-3.5 text-sm text-[#151515] transition-colors focus:border-[#0a66c2] focus:bg-white"
                    />
                    {fieldErrors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1 text-xs font-medium text-[#c53030]">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-[#2a2d3e]">
                      Email <span className="text-[#c53030]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={160}
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#e4e6eb] bg-[#fafafa] px-3.5 text-sm text-[#151515] transition-colors focus:border-[#0a66c2] focus:bg-white"
                    />
                    {fieldErrors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1 text-xs font-medium text-[#c53030]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-sm font-semibold text-[#2a2d3e]">
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      maxLength={120}
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Optional"
                      aria-invalid={Boolean(fieldErrors.company)}
                      aria-describedby={fieldErrors.company ? 'contact-company-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#e4e6eb] bg-[#fafafa] px-3.5 text-sm text-[#151515] transition-colors focus:border-[#0a66c2] focus:bg-white"
                    />
                    {fieldErrors.company && (
                      <p id="contact-company-error" role="alert" className="mt-1 text-xs font-medium text-[#c53030]">
                        {fieldErrors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#2a2d3e]">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      maxLength={30}
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Optional"
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? 'contact-phone-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#e4e6eb] bg-[#fafafa] px-3.5 text-sm text-[#151515] transition-colors focus:border-[#0a66c2] focus:bg-white"
                    />
                    {fieldErrors.phone && (
                      <p id="contact-phone-error" role="alert" className="mt-1 text-xs font-medium text-[#c53030]">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Services Selection */}
                {inquiryType === 'freelance' && (
                  <fieldset>
                    <legend className="text-sm font-semibold text-[#2a2d3e]">
                      Services Needed (optional)
                    </legend>
                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                      {SERVICES.map((service) => {
                        const checked = selectedServices.includes(service.key);
                        return (
                          <label
                            key={service.key}
                            className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2 text-sm transition-colors ${
                              checked
                                ? 'border-[#2f855a] bg-[#2f855a]/5 text-[#151515]'
                                : 'border-[#e4e6eb] bg-[#fafafa] text-[#555b6e] hover:border-[#2a2d3e]/30'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleService(service.key)}
                              className="h-4 w-4 accent-[#2f855a]"
                            />
                            <span className="font-medium">{service.title}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-[#2a2d3e]">
                    Message <span className="text-[#c53030]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    maxLength={3000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      inquiryType === 'hiring'
                        ? 'Share details about the role, team, and timeline...'
                        : 'Tell me about your project goals, features, and preferred timeline...'
                    }
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                    className="mt-1.5 w-full rounded-lg border border-[#e4e6eb] bg-[#fafafa] p-3.5 text-sm text-[#151515] transition-colors focus:border-[#0a66c2] focus:bg-white"
                  />
                  {fieldErrors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1 text-xs font-medium text-[#c53030]">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-[#c53030]">
                    {formError}{' '}
                    {fallbackEmail && (
                      <a
                        href={`mailto:${fallbackEmail}`}
                        className="underline hover:text-[#9b2c2c]"
                      >
                        Email {fallbackEmail}
                      </a>
                    )}
                  </p>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#555b6e]">
                    Messages are validated server-side and forwarded to {PROFILE.email}.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0a66c2] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084e96] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{isSubmitting ? 'Sending...' : 'Send Inquiry'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
