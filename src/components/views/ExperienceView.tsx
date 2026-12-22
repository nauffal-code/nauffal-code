import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  LANGUAGES,
  PROFILE,
  SKILL_GROUPS,
  STACK_FILTER_OPTIONS,
} from '../../data/portfolio';

function getStackFilterKey(skill: string): string | null {
  const normalized = skill === 'React.js' ? 'React' : skill;
  const match = STACK_FILTER_OPTIONS.find(
    (opt) => opt !== 'All' && opt.toLowerCase() === normalized.toLowerCase(),
  );
  return match ?? null;
}

interface ExperienceViewProps {
  onNavigate: (path: string) => void;
}

const SECTION_LINKS = [
  { href: '#exp-section', index: '01', label: 'Experience' },
  { href: '#edu-section', index: '02', label: 'Education' },
  { href: '#cert-section', index: '03', label: 'Certifications' },
  { href: '#cap-section', index: '04', label: 'Capabilities' },
];

export function ExperienceView({ onNavigate }: ExperienceViewProps) {
  return (
    <div className="w-full">
      {/* Editorial Header & At-a-Glance Proof */}
      <section className="bg-[#fafafa]">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 lg:pb-16 lg:pt-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2f855a]">Curriculum Vitae</p>
              <h1 className="mt-3 text-[clamp(2.25rem,4.8vw,3.5rem)] font-bold leading-[1.06] tracking-tight text-[#2a2d3e]">
                Experience &amp;{' '}
                <span className="font-editorial font-normal italic text-[#2f855a]">
                  Credentials
                </span>
              </h1>
              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#555b6e]">
                {PROFILE.fullName} · {PROFILE.status} · {PROFILE.location}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvDownloadName}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0a66c2] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#084e96]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>

              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="group inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-1 text-sm font-semibold text-[#2a2d3e] transition-colors duration-200 hover:text-[#0a66c2]"
              >
                <span>Get in touch</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Open Hairline Proof Strip */}
          <dl className="mt-12 grid grid-cols-1 gap-8 border-y border-[#e4e6eb] py-8 sm:grid-cols-3 sm:gap-10">
            {PROFILE.proofHighlights.map((item) => (
              <div key={item.value}>
                <dt className="font-heading text-2xl font-bold tracking-tight text-[#2a2d3e] tabular-nums lg:text-[1.75rem]">
                  {item.value}
                </dt>
                <dd className="mt-1.5 max-w-[30ch] text-sm leading-relaxed text-[#555b6e]">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>

          {/* Quiet Single-Line Section Index */}
          <nav
            aria-label="Curriculum vitae sections"
            className="mt-6 flex items-center gap-6 overflow-x-auto pb-1 sm:gap-9"
          >
            {SECTION_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group inline-flex shrink-0 items-baseline gap-2 whitespace-nowrap text-sm font-medium text-[#555b6e] transition-colors duration-200 hover:text-[#0a66c2]"
              >
                <span className="font-heading text-xs font-medium text-[#2f855a]/80 tabular-nums transition-colors duration-200 group-hover:text-[#0a66c2]">
                  {link.index}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 01 — Professional Experience */}
      <section
        id="exp-section"
        aria-labelledby="exp-heading"
        className="scroll-mt-20 border-t border-[#e4e6eb] bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="flex items-baseline gap-4">
              <span className="font-heading text-2xl font-light tracking-tight text-[#2f855a] tabular-nums sm:text-3xl">
                01
              </span>
              <h2
                id="exp-heading"
                className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#2a2d3e]"
              >
                Professional Experience
              </h2>
            </div>
            <p className="text-xs font-medium text-[#555b6e] tabular-nums">
              {EXPERIENCES.length} roles · Internship &amp; instruction
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#e4e6eb] border-y border-[#e4e6eb]">
            {EXPERIENCES.map((item) => (
              <article
                key={item.id}
                className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
              >
                <div className="lg:col-span-4">
                  <p className="font-heading text-sm font-semibold tracking-tight text-[#2a2d3e] tabular-nums">
                    {item.period}
                  </p>
                  <p className="mt-1.5 text-sm text-[#555b6e]">{item.location}</p>
                  {item.meta && (
                    <p className="mt-3 font-editorial text-[16px] italic text-[#2f855a]">
                      {item.meta}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-8">
                  <div className="pb-5">
                    <h3 className="font-heading text-2xl font-bold tracking-tight text-[#2a2d3e]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#0a66c2]">
                      {item.organization}
                    </p>
                  </div>

                  <ol className="divide-y divide-[#e4e6eb] border-y border-[#e4e6eb]">
                    {item.highlights.map((bullet, bulletIndex) => (
                      <li
                        key={bullet}
                        className="group/item grid grid-cols-[2rem_1fr] items-baseline gap-3 py-4 transition-colors duration-150 hover:bg-[#fafafa]/80 sm:px-2"
                      >
                        <span className="font-heading text-xs font-medium text-[#2f855a]/80 tabular-nums transition-colors duration-150 group-hover/item:text-[#0a66c2]">
                          {String(bulletIndex + 1).padStart(2, '0')}
                        </span>
                        <p className="max-w-[62ch] text-[15px] leading-[1.68] text-[#2a2d3e]/85 transition-colors duration-150 group-hover/item:text-[#151515]">
                          {bullet}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — Education */}
      <section
        id="edu-section"
        aria-labelledby="edu-heading"
        className="scroll-mt-20 border-t border-[#e4e6eb] bg-[#fafafa]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="flex items-baseline gap-4">
              <span className="font-heading text-2xl font-light tracking-tight text-[#2f855a] tabular-nums sm:text-3xl">
                02
              </span>
              <h2
                id="edu-heading"
                className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#2a2d3e]"
              >
                Education
              </h2>
            </div>
            <p className="text-xs font-medium text-[#555b6e] tabular-nums">
              Undergraduate studies · Current
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#e4e6eb] border-y border-[#e4e6eb]">
            {EDUCATION.map((edu) => (
              <article
                key={edu.id}
                className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
              >
                <div className="lg:col-span-4">
                  <p className="font-heading text-sm font-semibold tracking-tight text-[#2a2d3e] tabular-nums">
                    {edu.period}
                  </p>
                  <p className="mt-1.5 text-sm text-[#555b6e]">{edu.location}</p>
                  {edu.meta && (
                    <p className="mt-3 font-editorial text-[16px] italic text-[#2f855a] tabular-nums">
                      {edu.meta}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-8">
                  <h3 className="font-heading text-2xl font-bold tracking-tight text-[#2a2d3e]">
                    {edu.organization}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#0a66c2]">{edu.role}</p>

                  <p className="mt-5 max-w-[65ch] text-[15px] leading-[1.7] text-[#555b6e]">
                    {edu.highlights[0]}
                  </p>

                  {edu.coursework && (
                    <div className="mt-8">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="text-xs font-semibold text-[#2a2d3e]">
                          Relevant Coursework
                        </h4>
                        <span className="text-xs text-[#555b6e] tabular-nums">
                          {edu.coursework.length} core courses
                        </span>
                      </div>
                      <ol className="mt-3 divide-y divide-[#e4e6eb] border-y border-[#e4e6eb]">
                        {edu.coursework.map((course, courseIndex) => (
                          <li
                            key={course}
                            className="group/course flex items-baseline gap-4 py-3.5 transition-colors duration-150 hover:bg-white/80 sm:px-2"
                          >
                            <span className="font-heading text-xs font-medium text-[#2f855a]/85 tabular-nums transition-colors duration-150 group-hover/course:text-[#0a66c2]">
                              {String(courseIndex + 1).padStart(2, '0')}
                            </span>
                            <span className="font-heading text-[15px] font-medium tracking-tight text-[#2a2d3e]">
                              {course}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Certifications & Training */}
      <section
        id="cert-section"
        aria-labelledby="cert-heading"
        className="scroll-mt-20 border-t border-[#e4e6eb] bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="flex items-baseline gap-4">
              <span className="font-heading text-2xl font-light tracking-tight text-[#2f855a] tabular-nums sm:text-3xl">
                03
              </span>
              <h2
                id="cert-heading"
                className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#2a2d3e]"
              >
                Certifications &amp; Training
              </h2>
            </div>
            <p className="text-xs font-medium text-[#555b6e] tabular-nums">
              {CERTIFICATIONS.length} verified credentials
            </p>
          </div>

          <ul className="mt-10 divide-y divide-[#e4e6eb] border-y border-[#e4e6eb]">
            {CERTIFICATIONS.map((cert, index) => (
              <li
                key={cert.id}
                className="group grid grid-cols-12 items-baseline gap-4 py-6 transition-colors duration-200 hover:bg-[#fafafa]/80 sm:px-3"
              >
                <span className="col-span-2 font-heading text-base font-light text-[#2f855a]/80 tabular-nums transition-colors duration-200 group-hover:text-[#2f855a] sm:col-span-1">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="col-span-10 sm:col-span-8">
                  <h3 className="font-heading text-[16px] font-semibold tracking-tight text-[#2a2d3e] transition-colors duration-200 group-hover:text-[#0a66c2]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#555b6e]">
                    {cert.issuer}
                    {cert.credentialId ? (
                      <span className="tabular-nums"> · Credential ID: {cert.credentialId}</span>
                    ) : null}
                  </p>
                  {cert.detail && (
                    <p className="mt-1 text-xs font-medium text-[#2f855a]">{cert.detail}</p>
                  )}
                </div>

                <span className="col-span-10 col-start-3 text-xs font-medium text-[#555b6e] tabular-nums sm:col-span-3 sm:col-start-auto sm:text-right sm:text-sm">
                  {cert.issuedLabel}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — Technical Competencies & Languages */}
      <section
        id="cap-section"
        aria-labelledby="cap-heading"
        className="scroll-mt-20 border-t border-[#e4e6eb] bg-[#fafafa]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="flex items-baseline gap-4">
              <span className="font-heading text-2xl font-light tracking-tight text-[#2f855a] tabular-nums sm:text-3xl">
                04
              </span>
              <h2
                id="cap-heading"
                className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#2a2d3e]"
              >
                Capabilities &amp; Languages
              </h2>
            </div>

            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="group inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#0a66c2] transition-colors duration-200 hover:text-[#084e96]"
            >
              <span>Explore matching projects</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Technical Competencies — clean horizontal hairline ledger with clickable stacks */}
            <div className="lg:col-span-8">
              <div className="flex flex-col justify-between gap-1 pb-3 sm:flex-row sm:items-baseline sm:gap-4">
                <h3 className="text-xs font-semibold text-[#2a2d3e]">Technical Competencies</h3>
                <span className="text-xs text-[#555b6e]">
                  Select highlighted skills to filter projects
                </span>
              </div>

              <div className="divide-y divide-[#e4e6eb] border-y border-[#e4e6eb]">
                {SKILL_GROUPS.map((group, index) => (
                  <div
                    key={group.category}
                    className="grid gap-3.5 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <div className="flex items-baseline gap-2.5 sm:col-span-3">
                      <span className="font-heading text-sm font-light text-[#2f855a] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h4 className="font-heading text-[15px] font-bold tracking-tight text-[#2a2d3e]">
                        {group.category}
                      </h4>
                    </div>

                    <ul className="flex flex-wrap items-baseline gap-x-4 gap-y-2.5 sm:col-span-9">
                      {group.items.map((item) => {
                        const filterKey = getStackFilterKey(item);
                        if (filterKey) {
                          const href = `/projects?stack=${encodeURIComponent(filterKey)}`;
                          return (
                            <li key={item}>
                              <a
                                href={href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate(href);
                                }}
                                className="group/skill inline-flex items-center gap-0.5 whitespace-nowrap text-sm font-semibold text-[#2a2d3e] underline decoration-[#0a66c2]/30 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-[#0a66c2] hover:decoration-[#0a66c2]"
                              >
                                <span>{item}</span>
                                <ArrowUpRight
                                  className="h-3 w-3 text-[#0a66c2]/75 transition-transform duration-150 group-hover/skill:translate-x-[1px] group-hover/skill:-translate-y-[1px] group-hover/skill:text-[#0a66c2]"
                                  aria-hidden="true"
                                />
                              </a>
                            </li>
                          );
                        }
                        return (
                          <li key={item} className="whitespace-nowrap text-sm text-[#555b6e]">
                            {item}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Spoken Languages — refined white editorial panel */}
            <aside className="rounded-xl border border-[#e4e6eb] bg-white p-6 sm:p-7 lg:col-span-4">
              <div className="flex items-baseline justify-between gap-3 border-b border-[#e4e6eb] pb-4">
                <h3 className="text-xs font-semibold text-[#2a2d3e]">Spoken Languages</h3>
                <span className="text-xs text-[#555b6e] tabular-nums">
                  {LANGUAGES.length} languages
                </span>
              </div>

              <ul className="divide-y divide-[#e4e6eb]">
                {LANGUAGES.map((lang) => (
                  <li key={lang.language} className="py-5 last:pb-1">
                    <p className="font-heading text-lg font-bold tracking-tight text-[#2a2d3e]">
                      {lang.language}
                    </p>
                    <p className="mt-0.5 font-editorial text-[17px] italic text-[#2f855a]">
                      {lang.proficiency}
                    </p>
                    {lang.note && (
                      <p className="mt-2 text-xs leading-relaxed text-[#555b6e]">{lang.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Seamless Dark Closing Band (anchors into #1f2230 SiteFooter) */}
      <section className="bg-[#2a2d3e] text-[#fafafa]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-end lg:py-20">
          <div className="max-w-xl">
            <h2 className="font-heading text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold leading-[1.12] tracking-tight text-white">
              Interested in a{' '}
              <span className="font-editorial font-normal italic text-[#86d1a8]">
                conversation
              </span>
              ?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              Reach out for internship opportunities, junior engineering roles, or freelance
              collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0a66c2] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1976d2]"
            >
              <span>Contact Naufal</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap border-b border-white/30 text-sm font-medium text-white/90 transition-colors duration-200 hover:border-white hover:text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
