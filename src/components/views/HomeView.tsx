import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { PROFILE, PROJECTS } from '../../data/portfolio';
import { AboutWorkSection } from '../sections/AboutWorkSection';
import { ClosingCtaSection } from '../sections/ClosingCtaSection';
import { ServicesSection } from '../sections/ServicesSection';
import { TechnicalStackSection } from '../sections/TechnicalStackSection';
import { ProjectArtwork } from '../ui/ProjectArtwork';

interface HomeViewProps {
  onNavigate: (path: string) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const featured = PROJECTS.filter((p) => p.featured).sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div>
      {/* 1. Split Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#555b6e]">
              {PROFILE.location} <span aria-hidden="true">·</span> {PROFILE.status}
            </p>
            <h1 className="mt-4 text-[clamp(2.4rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#2a2d3e]">
              {PROFILE.fullName}
            </h1>
            <p className="mt-2 font-heading text-xl font-semibold text-[#0a66c2] sm:text-2xl">
              {PROFILE.role}
            </p>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#555b6e]">
              I design and build clean, maintainable web applications — uniting responsive
              React and Next.js interfaces with Node.js, Django, and relational databases for
              teams and independent clients.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0a66c2] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084e96]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#e4e6eb] bg-white px-6 py-3 text-sm font-semibold text-[#2a2d3e] transition-colors duration-150 hover:border-[#2a2d3e]"
              >
                <span>Start a Project</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-xl border border-[#e4e6eb] bg-white">
              <img
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                width={1200}
                height={896}
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full min-h-[280px] w-full object-cover lg:min-h-[420px]"
              />
            </div>
          </div>
        </div>

        {/* Verified Proof Strip — full width below hero split */}
        <div className="mt-12 grid gap-6 border-t border-[#e4e6eb] pt-8 sm:grid-cols-3">
          {PROFILE.proofHighlights.map((item) => (
            <div key={item.value} className="flex flex-col gap-1">
              <span className="font-heading text-2xl font-bold tracking-tight text-[#2a2d3e] tabular-nums">
                {item.value}
              </span>
              <span className="text-sm text-[#555b6e]">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. About Band */}
      <AboutWorkSection onNavigate={onNavigate} />

      {/* 3. Featured CV Projects (2x2 Balanced Grid) */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#2a2d3e]">
              Selected Work
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-[#555b6e]">
              Featured engineering projects from my CV — covering Django marketplaces,
              academic software systems, and modern React/TypeScript web platforms.
            </p>
          </div>
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#0a66c2] transition-colors hover:text-[#084e96]"
          >
            <span>Explore all work &amp; sandbox</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {featured.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#e4e6eb] bg-white transition-shadow duration-200 hover:shadow-md"
            >
              <a
                href={`/projects/${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/projects/${project.slug}`);
                }}
                aria-label={`Read case study for ${project.title}`}
                className="block"
              >
                {project.slug === 'developer-portfolio' ? (
                  <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-5 overflow-hidden bg-[#f6f3f4] p-8 transition-colors duration-200 group-hover:bg-[#eef1f6]">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.06]"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, #2a2d3e 1px, transparent 1px), linear-gradient(to bottom, #2a2d3e 1px, transparent 1px)',
                        backgroundSize: '28px 28px',
                      }}
                    />
                    <div className="relative flex h-12 w-52 items-center justify-center overflow-hidden">
                      <img
                        src={PROFILE.logos.light.lg}
                        alt="nauffal.code; brand wordmark"
                        className="h-auto w-full object-contain"
                      />
                    </div>
                    <div className="relative flex items-center gap-6 text-xs font-medium text-[#555b6e]">
                      <span>#0a66c2</span>
                      <span aria-hidden="true">·</span>
                      <span>#2a2d3e</span>
                      <span aria-hidden="true">·</span>
                      <span>#2f855a</span>
                    </div>
                  </div>
                ) : (
                  <ProjectArtwork
                    src={project.thumbnailUrl}
                    alt={project.thumbnailAlt}
                    title={project.title}
                    accentColor={project.accentColor}
                    aspectClassName="aspect-[16/10]"
                  />
                )}
              </a>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-[#555b6e]">
                  <span className={project.ownership === 'Academic Project' ? 'text-[#0a66c2]' : 'text-[#2f855a]'}>
                    {project.ownership}
                  </span>
                  {' · '}
                  <span className="tabular-nums">{project.year}</span>
                </p>

                <div className="mt-2 flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold tracking-tight text-[#2a2d3e]">
                    <a
                      href={`/projects/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/projects/${project.slug}`);
                      }}
                      className="transition-colors hover:text-[#0a66c2]"
                    >
                      {project.title}
                    </a>
                  </h3>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#555b6e] transition-colors hover:bg-[#f6f3f4] hover:text-[#151515]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#555b6e]">
                  {project.summary}
                </p>

                <p className="mt-4 flex-1 text-xs text-[#555b6e]">
                  {project.stack.slice(0, 5).join(' · ')}
                  {project.stack.length > 5 ? ` · +${project.stack.length - 5}` : ''}
                </p>

                <div className="mt-5 flex items-center gap-5 border-t border-[#e4e6eb] pt-4 text-sm font-semibold">
                  <a
                    href={`/projects/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/projects/${project.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-[#0a66c2] transition-colors hover:text-[#084e96]"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#2a2d3e] transition-colors hover:text-[#0a66c2]"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quiet note linking rebuilt Wedding Invitations & Sandbox */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#e4e6eb] pt-6 text-sm text-[#555b6e] sm:flex-row sm:items-center">
          <p>
            Looking for the rebuilt digital wedding invitations or interactive browser experiments?
          </p>
          <div className="flex flex-wrap items-center gap-5 font-semibold">
            <a
              href="/projects?category=invitation"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects?category=invitation');
              }}
              className="whitespace-nowrap text-[#2a2d3e] transition-colors hover:text-[#0a66c2]"
            >
              Wedding Invitations (2)
            </a>
            <a
              href="/projects?category=sandbox"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects?category=sandbox');
              }}
              className="whitespace-nowrap text-[#2f855a] transition-colors hover:text-[#236945]"
            >
              Sandbox / Experiments (5)
            </a>
          </div>
        </div>
      </section>

      {/* 4. Technical Capabilities */}
      <TechnicalStackSection onNavigate={onNavigate} />

      {/* 5. Freelance Services */}
      <ServicesSection onNavigate={onNavigate} />

      {/* 6. Dual-Audience Closing Band */}
      <ClosingCtaSection onNavigate={onNavigate} />
    </div>
  );
}
