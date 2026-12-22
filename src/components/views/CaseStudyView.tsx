import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Play } from 'lucide-react';
import { PROJECTS } from '../../data/portfolio';
import { findProjectBySlug, getAdjacentProjects } from '../../utils/portfolioFilters';
import { ProjectArtwork } from '../ui/ProjectArtwork';
import { NotFoundView } from './NotFoundView';

interface CaseStudyViewProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function CaseStudyView({ slug, onNavigate }: CaseStudyViewProps) {
  const project = findProjectBySlug(PROJECTS, slug);
  if (!project) {
    return (
      <NotFoundView
        title="Case study not found"
        message="The project you requested does not exist or may have moved."
        onNavigate={onNavigate}
      />
    );
  }

  const { prev, next } = getAdjacentProjects(PROJECTS, slug);

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
      <a
        href="/projects"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/projects');
        }}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#555b6e] transition-colors hover:text-[#0a66c2]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Projects</span>
      </a>

      <header className="mt-6">
        <p className="text-sm font-medium text-[#555b6e]">
          <span className={project.ownership === 'Academic Project' ? 'text-[#0a66c2]' : 'text-[#2f855a]'}>
            {project.ownership}
          </span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
        </p>

        <h1 className="mt-3 text-[clamp(2rem,4vw,2.85rem)] font-bold leading-[1.12] tracking-tight text-[#2a2d3e]">
          {project.title}
        </h1>

        <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-[#555b6e]">
          {project.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.internalRoute && (
            <a
              href={project.internalRoute}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(project.internalRoute!);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0a66c2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084e96]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Open Live Demo</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0a66c2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084e96]"
            >
              <span>Visit Live Site</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#e4e6eb] bg-white px-5 py-2.5 text-sm font-semibold text-[#2a2d3e] transition-colors hover:border-[#2a2d3e]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </header>

      {project.thumbnailUrl && (
        <div className="mt-10 overflow-hidden rounded-xl border border-[#e4e6eb] bg-white">
          <ProjectArtwork
            src={project.thumbnailUrl}
            alt={project.thumbnailAlt}
            title={project.title}
            accentColor={project.accentColor}
            aspectClassName="aspect-[16/9]"
          />
        </div>
      )}

      {/* Role & Stack summary */}
      <div className="mt-10 grid gap-6 border-y border-[#e4e6eb] py-6 sm:grid-cols-2">
        <div>
          <h2 className="text-xs font-semibold text-[#555b6e]">Role &amp; Responsibility</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#151515]">
            {project.caseStudy.role}
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold text-[#555b6e]">Technology Stack</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#151515]">
            {project.stack.join(' · ')}
          </p>
        </div>
      </div>

      {/* Narrative sections */}
      <div className="mt-12 space-y-12 text-base leading-[1.7] text-[#151515]">
        <section>
          <h2 className="text-2xl font-bold text-[#2a2d3e]">Overview</h2>
          <p className="mt-3 max-w-[68ch] text-[#555b6e]">{project.caseStudy.overview}</p>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="border-t border-[#e4e6eb] pt-5">
            <h2 className="text-lg font-bold text-[#2a2d3e]">Problem Statement</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#555b6e]">
              {project.caseStudy.problem}
            </p>
          </div>
          <div className="border-t border-[#e4e6eb] pt-5">
            <h2 className="text-lg font-bold text-[#2a2d3e]">Approach &amp; Solution</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#555b6e]">
              {project.caseStudy.solution}
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#2a2d3e]">Key Features</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.caseStudy.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="border-b border-[#e4e6eb] pb-3 text-sm text-[#151515]"
              >
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#2a2d3e]">Technical Architecture</h2>
          <ul className="mt-4 space-y-3">
            {project.caseStudy.architecture.map((point) => (
              <li key={point} className="text-sm leading-relaxed text-[#555b6e]">
                — {point}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#2a2d3e]">Engineering Challenges</h2>
          <div className="mt-4 space-y-5">
            {project.caseStudy.challenges.map((item) => (
              <div
                key={item.challenge}
                className="rounded-xl border border-[#e4e6eb] bg-white p-5"
              >
                <h3 className="text-sm font-bold text-[#2a2d3e]">{item.challenge}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#555b6e]">
                  {item.resolution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-[#f6f3f4] p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#2a2d3e]">Outcome</h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#151515]">
            {project.caseStudy.outcome}
          </p>
        </section>
      </div>

      {/* Next / Prev navigation */}
      {(prev || next) && (
        <nav
          aria-label="Adjacent case studies"
          className="mt-14 grid gap-4 border-t border-[#e4e6eb] pt-8 sm:grid-cols-2"
        >
          {prev ? (
            <a
              href={`/projects/${prev.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/projects/${prev.slug}`);
              }}
              className="group flex flex-col gap-1 rounded-xl border border-[#e4e6eb] bg-white p-5 transition-colors hover:border-[#0a66c2]"
            >
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#555b6e]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous Project
              </span>
              <span className="font-heading text-base font-bold text-[#2a2d3e] group-hover:text-[#0a66c2]">
                {prev.title}
              </span>
            </a>
          ) : (
            <div />
          )}

          {next && (
            <a
              href={`/projects/${next.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/projects/${next.slug}`);
              }}
              className="group flex flex-col items-end gap-1 rounded-xl border border-[#e4e6eb] bg-white p-5 text-right transition-colors hover:border-[#0a66c2]"
            >
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#555b6e]">
                Next Project
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-heading text-base font-bold text-[#2a2d3e] group-hover:text-[#0a66c2]">
                {next.title}
              </span>
            </a>
          )}
        </nav>
      )}
    </article>
  );
}
