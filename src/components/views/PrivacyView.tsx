import { ArrowLeft, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface PrivacyViewProps {
  onNavigate: (path: string) => void;
}

const PRIVACY_SECTIONS = [
  {
    index: '01',
    title: 'Information You Voluntarily Provide',
    body: [
      'When you submit the contact form, this site collects the details you choose to share: your name, email address, optional company or organization, optional phone/WhatsApp number, inquiry type, selected services, and message content.',
      'No account creation, payment details, or sensitive personal identifiers are collected on this portfolio.',
    ],
  },
  {
    index: '02',
    title: 'How Contact Inquiries Are Processed',
    body: [
      'Form submissions are validated server-side and forwarded by email to the portfolio owner through Resend (a transactional email delivery service).',
      'To protect the contact endpoint from spam and abuse, a temporary, keyed cryptographic hash of your network address is kept strictly in short-lived server memory for rate limiting and automatically cleared after a few minutes. Raw IP addresses are not stored in application logs.',
    ],
  },
  {
    index: '03',
    title: 'Optional WhatsApp Handoff',
    body: [
      'Direct WhatsApp chat is unlocked only after you submit a valid contact form inquiry. The generated handoff link uses a short-lived temporary session token so phone details remain protected from automated scrapers.',
    ],
  },
  {
    index: '04',
    title: 'Browser Storage & Cookies',
    body: [
      'This website does not use advertising cookies, cross-site trackers, or third-party behavioral analytics scripts.',
      'Certain interactive demos store functional state solely inside your own browser using localStorage—specifically RSVP demo entries in the Wedding Invitation showcases, your Snake high score, and your Grocery Bud list. This data never leaves your device and can be cleared anytime from your browser settings.',
    ],
  },
  {
    index: '05',
    title: 'Retention, Security & Your Rights',
    body: [
      'Delivered inquiries are retained only as long as needed to respond to your project brief, hiring discussion, or general question. You may request access, correction, or deletion of any message you sent by emailing directly.',
      'This notice is intended to provide clear transparency regarding data handling on a personal portfolio site and is aligned with applicable data-protection principles, including Indonesia’s Personal Data Protection Law (UU No. 27 Tahun 2022).',
    ],
  },
] as const;

export function PrivacyView({ onNavigate }: PrivacyViewProps) {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#555b6e] transition-colors hover:text-[#0a66c2]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </a>

      <header className="mt-6 max-w-2xl">
        <p className="text-sm font-medium text-[#2f855a]">Privacy Notice</p>
        <h1 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[#2a2d3e]">
          Privacy &amp; Data{' '}
          <span className="font-editorial font-normal italic text-[#2f855a]">Handling</span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#555b6e]">
          A straightforward summary of what information this portfolio collects, why it is used,
          and how it is protected. Last updated December 2026.
        </p>
      </header>

      <div className="mt-12 divide-y divide-[#e4e6eb] border-y border-[#e4e6eb]">
        {PRIVACY_SECTIONS.map((section) => (
          <section
            key={section.index}
            className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-8"
          >
            <div className="flex items-baseline gap-3 sm:col-span-4">
              <span className="font-heading text-base font-light text-[#2f855a] tabular-nums">
                {section.index}
              </span>
              <h2 className="font-heading text-lg font-bold tracking-tight text-[#2a2d3e]">
                {section.title}
              </h2>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[#555b6e] sm:col-span-8">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-10 rounded-xl border border-[#e4e6eb] bg-white p-6 sm:p-8">
        <h2 className="font-heading text-lg font-bold tracking-tight text-[#2a2d3e]">
          Privacy &amp; Deletion Requests
        </h2>
        <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#555b6e]">
          Questions about this notice or requests to delete a previous inquiry can be sent
          directly to {PROFILE.fullName}:
        </p>
        <a
          href={`mailto:${PROFILE.email}`}
          className="mt-4 inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-[#0a66c2] transition-colors hover:text-[#084e96]"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>{PROFILE.email}</span>
        </a>
      </section>
    </div>
  );
}
