import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Gamepad2, Github, Heart, Search, X } from 'lucide-react';
import { PROJECTS, STACK_FILTER_OPTIONS } from '../../data/portfolio';
import type { Project } from '../../types/portfolio';
import { filterProjects, type ProjectFilterCategory } from '../../utils/portfolioFilters';
import { ProjectArtwork } from '../ui/ProjectArtwork';
import { TechnologySelect } from '../ui/TechnologySelect';

interface ProjectsViewProps {
  initialCategory?: string | null;
  initialStack?: string | null;
  onNavigate: (path: string) => void;
}

const CATEGORY_TABS: { key: ProjectFilterCategory; label: string }[] = [
  { key: 'all', label: 'All Work' },
  { key: 'flagship', label: 'Selected Work' },
  { key: 'invitation', label: 'Wedding Invitations' },
  { key: 'sandbox', label: 'Sandbox' },
];

function ProjectCard({
  project,
  onNavigate,
}: {
  project: Project;
  onNavigate: (path: string) => void;
}) {
  const detailPath = `/projects/${project.slug}`;
  const isSandbox = project.category === 'sandbox';

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#e4e6eb] bg-white transition-shadow duration-200 hover:shadow-md">
      {!isSandbox ? (
        <a
          href={detailPath}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(detailPath);
          }}
          aria-label={`Open ${project.title}`}
          className="block"
        >
          {project.slug === 'developer-portfolio' ? (
            <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-[#f6f3f4] p-8 transition-colors duration-200 group-hover:bg-[#eef1f6]">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #2a2d3e 1px, transparent 1px), linear-gradient(to bottom, #2a2d3e 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="relative flex h-11 w-48 items-center justify-center overflow-hidden">
                <img
                  src="/assets/aistudio/lg-logo-nobg_e4bff500.png"
                  alt="nauffal.code; brand wordmark"
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="relative flex items-center gap-4 text-xs font-medium text-[#555b6e]">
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
      ) : null}

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-[#555b6e]">
          <span className={project.ownership === 'Academic Project' ? 'text-[#0a66c2]' : 'text-[#2f855a]'}>
            {project.ownership}
          </span>
          {' · '}
          <span className="tabular-nums">{project.year}</span>
        </p>

        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold tracking-tight text-[#2a2d3e]">
            <a
              href={isSandbox && project.internalRoute ? project.internalRoute : detailPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(isSandbox && project.internalRoute ? project.internalRoute : detailPath);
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
              aria-label={`View ${project.title} on GitHub`}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#555b6e] transition-colors hover:bg-[#f6f3f4] hover:text-[#151515]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#555b6e]">{project.summary}</p>

        <p className="mt-4 flex-1 text-xs text-[#555b6e]">
          {project.stack.slice(0, 4).join(' · ')}
          {project.stack.length > 4 ? ` · +${project.stack.length - 4}` : ''}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#e4e6eb] pt-4 text-sm font-semibold">
          {project.internalRoute ? (
            <a
              href={project.internalRoute}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(project.internalRoute!);
              }}
              className="inline-flex items-center gap-1.5 text-[#0a66c2] transition-colors hover:text-[#084e96]"
            >
              {project.category === 'invitation' ? (
                <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{project.category === 'invitation' ? 'Open Invitation' : 'Open Demo'}</span>
            </a>
          ) : (
            <a
              href={detailPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(detailPath);
              }}
              className="inline-flex items-center gap-1.5 text-[#0a66c2] transition-colors hover:text-[#084e96]"
            >
              <span>Case Study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          {project.category === 'invitation' && (
            <a
              href={detailPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(detailPath);
              }}
              className="text-[#2a2d3e] transition-colors hover:text-[#0a66c2]"
            >
              Details
            </a>
          )}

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
  );
}

export function ProjectsView({ initialCategory, initialStack, onNavigate }: ProjectsViewProps) {
  const resolveCategory = (raw?: string | null): ProjectFilterCategory => {
    if (raw === 'flagship' || raw === 'invitation' || raw === 'sandbox') return raw;
    return 'all';
  };

  const resolveStack = (raw?: string | null): string => {
    if (!raw) return 'All';
    const match = STACK_FILTER_OPTIONS.find(
      (opt) => opt.toLowerCase() === raw.trim().toLowerCase(),
    );
    return match ?? 'All';
  };

  const [category, setCategory] = useState<ProjectFilterCategory>(resolveCategory(initialCategory));
  const [stack, setStack] = useState<string>(resolveStack(initialStack));
  const [query, setQuery] = useState<string>('');

  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [tabIndicator, setTabIndicator] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    initialized: boolean;
    animate: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, initialized: false, animate: false });

  const updateTabIndicator = useCallback(() => {
    const activeEl = tabRefs.current[category];
    if (!activeEl) return;
    const nextLeft = activeEl.offsetLeft;
    const nextTop = activeEl.offsetTop;
    const nextWidth = activeEl.offsetWidth;
    const nextHeight = activeEl.offsetHeight;
    setTabIndicator((prev) => {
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
  }, [category]);

  useLayoutEffect(() => {
    updateTabIndicator();
  }, [updateTabIndicator]);

  useLayoutEffect(() => {
    if (!tabIndicator.initialized || tabIndicator.animate) return;
    const rafId = requestAnimationFrame(() => {
      setTabIndicator((prev) => (prev.animate ? prev : { ...prev, animate: true }));
    });
    return () => cancelAnimationFrame(rafId);
  }, [tabIndicator.initialized, tabIndicator.animate]);

  useLayoutEffect(() => {
    const listEl = tablistRef.current;
    if (!listEl) return;

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateTabIndicator) : null;
    observer?.observe(listEl);
    window.addEventListener('resize', updateTabIndicator);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) updateTabIndicator();
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('resize', updateTabIndicator);
    };
  }, [updateTabIndicator]);

  useEffect(() => {
    setCategory(resolveCategory(initialCategory));
  }, [initialCategory]);

  useEffect(() => {
    setStack(resolveStack(initialStack));
  }, [initialStack]);

  const stackCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const opt of STACK_FILTER_OPTIONS) {
      if (opt === 'All') continue;
      map.set(opt, filterProjects(PROJECTS, { category, stack: opt }).length);
    }
    return map;
  }, [category]);

  const filtered = useMemo(
    () => filterProjects(PROJECTS, { category, stack, query }),
    [category, stack, query],
  );

  const flagshipItems = filtered.filter((p) => p.category === 'flagship');
  const invitationItems = filtered.filter((p) => p.category === 'invitation');
  const sandboxItems = filtered.filter((p) => p.category === 'sandbox');

  const hasActiveFilters = category !== 'all' || stack !== 'All' || query.trim() !== '';

  const resetFilters = () => {
    setCategory('all');
    setStack('All');
    setQuery('');
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#2f855a]">Portfolio Archive</p>
        <h1 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[#2a2d3e]">
          Projects &amp; Experiments
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#555b6e]">
          Featured CV applications with engineering case studies, rebuilt digital wedding
          invitations, and a dedicated Sandbox housing five playable JavaScript experiments.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-10 flex flex-col gap-4 border-y border-[#e4e6eb] py-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Filter projects by category"
          className="relative flex flex-wrap items-center gap-1 rounded-lg bg-[#f6f3f4] p-1"
        >
          {tabIndicator.initialized && (
            <span
              aria-hidden="true"
              data-category-indicator="true"
              className={`pointer-events-none absolute left-0 top-0 rounded-md bg-white shadow-sm ${
                tabIndicator.animate
                  ? 'transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]'
                  : 'transition-none'
              }`}
              style={{
                width: `${tabIndicator.width}px`,
                height: `${tabIndicator.height}px`,
                transform: `translate3d(${tabIndicator.left}px, ${tabIndicator.top}px, 0)`,
              }}
            />
          )}
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[tab.key] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.key)}
                className={`relative z-10 min-h-[38px] whitespace-nowrap rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  active
                    ? 'text-[#2a2d3e]'
                    : 'text-[#555b6e] hover:text-[#151515]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555b6e]"
              aria-hidden="true"
            />
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or stack..."
              className="min-h-[42px] w-full rounded-lg border border-[#e4e6eb] bg-white pl-9 pr-3 text-sm text-[#151515] placeholder:text-[#555b6e]/70 transition-colors focus:border-[#0a66c2] focus:outline-none sm:w-56"
            />
          </div>

          <TechnologySelect
            options={STACK_FILTER_OPTIONS}
            value={stack}
            onChange={setStack}
            counts={stackCounts}
          />

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[42px] items-center justify-center gap-1 whitespace-nowrap rounded-lg px-3 text-sm font-medium text-[#555b6e] transition-colors hover:bg-[#f6f3f4] hover:text-[#151515]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-xl border border-[#e4e6eb] bg-white px-6 py-16 text-center">
          <h2 className="text-lg font-bold text-[#2a2d3e]">No matching projects</h2>
          <p className="mt-2 text-sm text-[#555b6e]">
            Try clearing your search query or switching to All Technologies.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-[#0a66c2] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#084e96]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-12 space-y-16">
          {flagshipItems.length > 0 && (
            <section aria-labelledby="heading-flagship">
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 id="heading-flagship" className="text-2xl font-bold text-[#2a2d3e]">
                  Selected Work
                </h2>
                <span className="text-sm text-[#555b6e] tabular-nums">
                  {flagshipItems.length} {flagshipItems.length === 1 ? 'project' : 'projects'}
                </span>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                {flagshipItems.map((project) => (
                  <ProjectCard key={project.id} project={project} onNavigate={onNavigate} />
                ))}
              </div>
            </section>
          )}

          {invitationItems.length > 0 && (
            <section aria-labelledby="heading-invitations">
              <div className="mb-6 flex items-baseline justify-between gap-4 border-t border-[#e4e6eb] pt-10">
                <div>
                  <h2 id="heading-invitations" className="text-2xl font-bold text-[#2a2d3e]">
                    Rebuilt Digital Wedding Invitations
                  </h2>
                  <p className="mt-1 text-sm text-[#555b6e]">
                    Previously broken links restored as live, mobile-first interactive invitations with countdown and RSVP.
                  </p>
                </div>
                <span className="shrink-0 text-sm text-[#555b6e] tabular-nums">
                  {invitationItems.length} demos
                </span>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                {invitationItems.map((project) => (
                  <ProjectCard key={project.id} project={project} onNavigate={onNavigate} />
                ))}
              </div>
            </section>
          )}

          {sandboxItems.length > 0 && (
            <section aria-labelledby="heading-sandbox">
              <div className="mb-6 flex items-baseline justify-between gap-4 border-t border-[#e4e6eb] pt-10">
                <div>
                  <h2 id="heading-sandbox" className="text-2xl font-bold text-[#2a2d3e]">
                    Sandbox &amp; Experiments
                  </h2>
                  <p className="mt-1 text-sm text-[#555b6e]">
                    Interactive front-end mini-games and utilities built to sharpen DOM logic, state management, and UX polish.
                  </p>
                </div>
                <span className="shrink-0 text-sm text-[#555b6e] tabular-nums">
                  {sandboxItems.length} apps
                </span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {sandboxItems.map((project) => (
                  <ProjectCard key={project.id} project={project} onNavigate={onNavigate} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
