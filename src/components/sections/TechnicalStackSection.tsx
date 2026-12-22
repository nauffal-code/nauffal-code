import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/portfolio';
import { filterProjects } from '../../utils/portfolioFilters';

interface TechnicalStackSectionProps {
  onNavigate: (path: string) => void;
}

interface StackEntry {
  name: string;
  detail: string;
  filterKey?: string;
}

interface StackLayer {
  index: string;
  key: string;
  label: string;
  shortLabel: string;
  description: string;
  entries: StackEntry[];
}

const STACK_LAYERS: StackLayer[] = [
  {
    index: '01',
    key: 'languages',
    label: 'Languages',
    shortLabel: 'Languages',
    description: 'Core syntax for interactive interfaces, back-end logic, and university coursework.',
    entries: [
      { name: 'TypeScript', detail: 'Typed JS', filterKey: 'TypeScript' },
      { name: 'JavaScript', detail: 'ES2022+', filterKey: 'JavaScript' },
      { name: 'Python', detail: 'Web & CLI', filterKey: 'Python' },
      { name: 'PHP', detail: 'Server Scripting' },
      { name: 'Java', detail: 'OOP Coursework' },
      { name: 'HTML', detail: 'Semantic Markup' },
      { name: 'CSS', detail: 'Layout & Motion' },
    ],
  },
  {
    index: '02',
    key: 'frontend',
    label: 'Front-End',
    shortLabel: 'Front-End',
    description: 'Responsive component systems translating UI/UX designs cleanly across screens.',
    entries: [
      { name: 'React.js', detail: 'UI Architecture', filterKey: 'React' },
      { name: 'Next.js', detail: 'App Router & SSR', filterKey: 'Next.js' },
      { name: 'Vue.js', detail: 'Reactive UI' },
      { name: 'Tailwind CSS', detail: 'Design Tokens', filterKey: 'Tailwind CSS' },
      { name: 'Bootstrap', detail: 'Grid Systems' },
    ],
  },
  {
    index: '03',
    key: 'backend',
    label: 'Back-End',
    shortLabel: 'Back-End',
    description: 'Structured server endpoints, validation, authentication, and service integrations.',
    entries: [
      { name: 'Node.js', detail: 'Runtime', filterKey: 'Node.js' },
      { name: 'Express.js', detail: 'HTTP APIs' },
      { name: 'Django', detail: 'Python MVC', filterKey: 'Django' },
      { name: 'REST APIs', detail: 'JSON Contracts' },
    ],
  },
  {
    index: '04',
    key: 'data-tools',
    label: 'Databases & Tools',
    shortLabel: 'Data & Tools',
    description: 'Schema modeling, persistent data layers, version control, and design handoff.',
    entries: [
      { name: 'PostgreSQL', detail: 'Relational DB', filterKey: 'PostgreSQL' },
      { name: 'MySQL', detail: 'Relational DB', filterKey: 'MySQL' },
      { name: 'MongoDB', detail: 'Document Store' },
      { name: 'Git & GitHub', detail: 'Version Control' },
      { name: 'Postman', detail: 'API Testing' },
      { name: 'Figma', detail: 'UI Design' },
    ],
  },
];

export function TechnicalStackSection({ onNavigate }: TechnicalStackSectionProps) {
  const [activeLayer, setActiveLayer] = useState<string>('all');
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    initialized: boolean;
    animate: boolean;
  }>({ left: 0, width: 0, initialized: false, animate: false });

  const updateIndicator = useCallback(() => {
    const activeEl = tabRefs.current[activeLayer];
    if (!activeEl) return;
    const nextLeft = activeEl.offsetLeft;
    const nextWidth = activeEl.offsetWidth;
    setIndicator((prev) => {
      if (prev.initialized && prev.left === nextLeft && prev.width === nextWidth) {
        return prev;
      }
      return {
        left: nextLeft,
        width: nextWidth,
        initialized: true,
        animate: prev.initialized ? prev.animate : false,
      };
    });
  }, [activeLayer]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  // Enable transitions one frame after initial positioning so load doesn't fly in
  // while guaranteeing the very first tab click glides smoothly.
  useLayoutEffect(() => {
    if (!indicator.initialized || indicator.animate) return;
    const rafId = requestAnimationFrame(() => {
      setIndicator((prev) => (prev.animate ? prev : { ...prev, animate: true }));
    });
    return () => cancelAnimationFrame(rafId);
  }, [indicator.initialized, indicator.animate]);

  useLayoutEffect(() => {
    const listEl = tablistRef.current;
    if (!listEl) return;

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateIndicator) : null;
    observer?.observe(listEl);
    window.addEventListener('resize', updateIndicator);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) updateIndicator();
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('resize', updateIndicator);
    };
  }, [updateIndicator]);

  const projectCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const layer of STACK_LAYERS) {
      for (const entry of layer.entries) {
        if (entry.filterKey) {
          const count = filterProjects(PROJECTS, { stack: entry.filterKey }).length;
          if (count > 0) map.set(entry.filterKey, count);
        }
      }
    }
    return map;
  }, []);

  const visibleLayers =
    activeLayer === 'all'
      ? STACK_LAYERS
      : STACK_LAYERS.filter((layer) => layer.key === activeLayer);

  const totalCount = useMemo(
    () => STACK_LAYERS.reduce((sum, layer) => sum + layer.entries.length, 0),
    [],
  );

  return (
    <section
      aria-labelledby="technical-stack-heading"
      className="border-y border-[#e4e6eb] bg-white"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2
              id="technical-stack-heading"
              className="scroll-mt-24 text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#2a2d3e]"
            >
              Technical Stack
            </h2>
            <p className="mt-2 font-editorial text-lg italic text-[#2f855a]">
              Structured across interface, server, and data layers.
            </p>
          </div>
          <p className="text-xs font-medium text-[#555b6e] tabular-nums">
            {activeLayer === 'all'
              ? `${totalCount} technologies across 4 layers`
              : `${visibleLayers[0]?.entries.length ?? 0} technologies in ${visibleLayers[0]?.label}`}
          </p>
        </div>

        {/* Single-line Minimalist Underline Tabs with Sliding Active Indicator */}
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Filter technical stack layers"
          className="relative mt-8 flex items-center gap-6 overflow-x-auto border-b border-[#e4e6eb] sm:gap-8"
        >
          <button
            ref={(el) => {
              tabRefs.current.all = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeLayer === 'all'}
            onClick={() => setActiveLayer('all')}
            className={`relative shrink-0 whitespace-nowrap pb-3 text-sm font-semibold transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              activeLayer === 'all'
                ? 'text-[#0a66c2]'
                : 'text-[#555b6e] hover:text-[#151515]'
            }`}
          >
            All Layers
          </button>
          {STACK_LAYERS.map((layer) => {
            const selected = activeLayer === layer.key;
            return (
              <button
                key={layer.key}
                ref={(el) => {
                  tabRefs.current[layer.key] = el;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveLayer(layer.key)}
                className={`relative shrink-0 whitespace-nowrap pb-3 text-sm font-semibold transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  selected
                    ? 'text-[#0a66c2]'
                    : 'text-[#555b6e] hover:text-[#151515]'
                }`}
              >
                {layer.shortLabel}
              </button>
            );
          })}
          {indicator.initialized && (
            <span
              aria-hidden="true"
              data-tab-indicator="true"
              className={`pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[#0a66c2] ${
                indicator.animate
                  ? 'transition-[transform,width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]'
                  : 'transition-none'
              }`}
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
              }}
            />
          )}
        </div>

        {/* Open Architectural Ledger Rows */}
        <div className="divide-y divide-[#e4e6eb]">
          {visibleLayers.map((layer) => (
            <div
              key={layer.key}
              className="group/layer grid gap-8 py-9 lg:grid-cols-12 lg:gap-12 lg:py-11"
            >
              {/* Layer Index & Summary */}
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3.5">
                  <span className="font-heading text-2xl font-light tracking-tight text-[#2f855a]/85 tabular-nums transition-colors duration-200 group-hover/layer:text-[#2f855a]">
                    {layer.index}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-[#2a2d3e]">
                    {layer.label}
                  </h3>
                </div>
                <p className="mt-2.5 max-w-[34ch] text-sm leading-relaxed text-[#555b6e]">
                  {layer.description}
                </p>
              </div>

              {/* Borderless Hairline-Ruled Technology Matrix */}
              <ul className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:col-span-8 lg:gap-x-10 lg:gap-y-6">
                {layer.entries.map((entry) => {
                  const count = entry.filterKey ? projectCounts.get(entry.filterKey) ?? 0 : 0;
                  const isInteractive = Boolean(entry.filterKey && count > 0);
                  const href = entry.filterKey
                    ? `/projects?stack=${encodeURIComponent(entry.filterKey)}`
                    : undefined;

                  if (isInteractive && href) {
                    return (
                      <li key={entry.name}>
                        <a
                          href={href}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(href);
                          }}
                          aria-label={`View ${count} ${count === 1 ? 'project' : 'projects'} built with ${entry.name}`}
                          className="group flex h-full flex-col justify-between border-b border-[#e4e6eb] pb-3.5 transition-colors duration-150 hover:border-[#0a66c2] focus-visible:border-[#0a66c2]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-heading text-[15px] font-semibold tracking-tight text-[#2a2d3e] transition-colors duration-150 group-hover:text-[#0a66c2]">
                              {entry.name}
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-0.5 text-xs font-medium text-[#0a66c2]/80 tabular-nums transition-colors duration-150 group-hover:text-[#0a66c2]">
                              <span>{count}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                          <span className="mt-1 text-xs text-[#555b6e]">{entry.detail}</span>
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={entry.name}
                      className="flex h-full flex-col justify-between border-b border-[#e4e6eb]/70 pb-3.5"
                    >
                      <span className="font-heading text-[15px] font-medium tracking-tight text-[#2a2d3e]/85">
                        {entry.name}
                      </span>
                      <span className="mt-1 text-xs text-[#555b6e]/90">{entry.detail}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#555b6e]">
          Technologies with a project count link directly to matching builds and case studies.
        </p>
      </div>
    </section>
  );
}
