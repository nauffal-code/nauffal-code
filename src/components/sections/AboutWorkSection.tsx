import { ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface AboutWorkSectionProps {
  onNavigate: (path: string) => void;
}

const PRACTICE_PILLARS = [
  {
    index: '01',
    title: 'Interface Craft',
    description:
      'Translating Figma layouts into accessible, reusable React, Next.js, and Tailwind CSS components that hold up cleanly across desktop and mobile.',
    linkLabel: 'Selected Work',
    href: '/projects?category=flagship',
  },
  {
    index: '02',
    title: 'Full-Stack Systems',
    description:
      'Connecting clear front-end flows to Node.js and Django back-ends, relational schemas, authentication, and payment integrations.',
    linkLabel: 'Explore Case Studies',
    href: '/projects',
  },
  {
    index: '03',
    title: 'Clear Communication',
    description:
      'Shaped by 200+ hours of teaching web fundamentals, writing technical documentation, and collaborating in cross-functional teams.',
    linkLabel: 'Experience & Credentials',
    href: '/experience',
  },
] as const;

const PROFILE_FACTS = [
  { label: 'Location', value: 'Bogor, West Java, Indonesia' },
  { label: 'Education', value: 'B.S. Information Systems · 5th Semester' },
  { label: 'Languages', value: 'Indonesian (Native), English (B2), Japanese' },
] as const;

export function AboutWorkSection({ onNavigate }: AboutWorkSectionProps) {
  return (
    <section
      aria-labelledby="about-work-heading"
      className="border-y border-[#e4e6eb] bg-[#f6f3f4]/70"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        {/* Top Split: Heading + Facts (Left) | Editorial Statement + Actions (Right) */}
        <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8">
          <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1">
            <h2
              id="about-work-heading"
              className="scroll-mt-24 text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#2a2d3e]"
            >
              About My Work
            </h2>
            <p className="mt-2 font-editorial text-lg italic text-[#2f855a]">
              Engineering clarity over unnecessary complexity.
            </p>
          </div>

          <div className="flex flex-col justify-between lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
            <div>
              <p className="font-heading text-[clamp(1.4rem,2.35vw,1.95rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#2a2d3e] [text-wrap:balance]">
                I build responsive web applications and database-driven systems focused on{' '}
                <span className="font-editorial font-normal italic text-[#2f855a]">
                  clarity, maintainability,
                </span>{' '}
                and real user workflows.
              </p>

              <p className="mt-6 max-w-[66ch] text-[15px] leading-[1.75] text-[#555b6e]">
                Through a remote Front-End internship on an EdTech LMS, Information Systems
                coursework, and independent builds, I combine React, Next.js, TypeScript, and
                Node.js with Django and relational databases — backed by 200+ hours of hands-on
                web development instruction.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#e4e6eb] pt-6 text-sm font-semibold">
              <a
                href="/experience"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/experience');
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-[#0a66c2] transition-colors duration-150 hover:text-[#084e96]"
              >
                <span>View Experience &amp; Education</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvDownloadName}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-[#2a2d3e] transition-colors duration-150 hover:text-[#0a66c2]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Full CV (PDF)</span>
              </a>
            </div>
          </div>

          <dl className="divide-y divide-[#e4e6eb] border-t border-[#e4e6eb] text-sm lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:self-end">
            {PROFILE_FACTS.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-0.5 py-3">
                <dt className="text-xs font-medium text-[#555b6e]">{fact.label}</dt>
                <dd className="font-medium text-[#2a2d3e]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Bottom 3-Column Open Architectural Pillars */}
        <div className="mt-14 grid gap-8 md:grid-cols-3 lg:mt-16 lg:gap-10">
          {PRACTICE_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="group flex flex-col border-t border-[#e4e6eb] pt-6 transition-colors duration-150 hover:border-[#0a66c2]"
            >
              <span className="font-heading text-xl font-light tracking-tight text-[#2f855a]/85 tabular-nums transition-colors duration-150 group-hover:text-[#2f855a]">
                {pillar.index}
              </span>
              <h3 className="mt-3 text-base font-bold tracking-tight text-[#2a2d3e]">
                {pillar.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#555b6e]">
                {pillar.description}
              </p>
              <a
                href={pillar.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(pillar.href);
                }}
                className="mt-5 inline-flex min-h-[36px] w-fit items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#2a2d3e] transition-colors duration-150 hover:text-[#0a66c2] group-hover:text-[#0a66c2]"
              >
                <span>{pillar.linkLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-[2px]"
                  aria-hidden="true"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
