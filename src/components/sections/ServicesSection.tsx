import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../../data/portfolio';

interface ServicesSectionProps {
  onNavigate: (path: string) => void;
}

export function ServicesSection({ onNavigate }: ServicesSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0]?.id ?? null);

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="services-heading"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
    >
      {/* Editorial Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <h2
            id="services-heading"
            className="scroll-mt-24 text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#2a2d3e]"
          >
            Services
          </h2>
          <p className="mt-2 font-editorial text-lg italic text-[#2f855a]">
            Structured around clear deliverables and real outcomes.
          </p>
        </div>

        <p className="text-xs font-medium text-[#555b6e] tabular-nums">
          {SERVICES.length} areas of work · Select a row for deliverables
        </p>
      </div>

      {/* Minimalist Interactive Service Directory */}
      <div className="mt-10 divide-y divide-[#e4e6eb] border-y border-[#e4e6eb]">
        {SERVICES.map((service, index) => {
          const isOpen = expandedId === service.id;
          const buttonId = `service-trigger-${service.id}`;
          const panelId = `service-panel-${service.id}`;
          const number = String(index + 1).padStart(2, '0');
          const contactHref = `/contact?service=${service.key}`;

          return (
            <div
              key={service.id}
              className={`transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isOpen ? 'bg-white/75' : 'hover:bg-white/50'
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleService(service.id)}
                  className="group grid w-full grid-cols-12 items-center gap-4 px-1 py-6 text-left sm:px-3 sm:py-7"
                >
                  <span
                    className={`col-span-2 font-heading text-xl font-light tracking-tight tabular-nums transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] sm:col-span-1 sm:text-2xl ${
                      isOpen ? 'text-[#2f855a]' : 'text-[#2f855a]/75 group-hover:text-[#2f855a]'
                    }`}
                  >
                    {number}
                  </span>

                  <span
                    className={`col-span-8 font-heading text-lg font-bold tracking-tight transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] sm:col-span-5 sm:text-2xl ${
                      isOpen ? 'text-[#0a66c2]' : 'text-[#2a2d3e] group-hover:text-[#0a66c2]'
                    }`}
                  >
                    {service.title}
                  </span>

                  <span
                    aria-hidden={isOpen}
                    className={`hidden truncate pr-4 text-sm text-[#555b6e] transition-opacity duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] sm:col-span-5 sm:block ${
                      isOpen ? 'opacity-0' : 'opacity-100'
                    }`}
                  >
                    {service.deliverables.slice(0, 2).join(' · ')}
                  </span>

                  <span className="col-span-2 flex justify-end sm:col-span-1">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                        isOpen
                          ? 'border-[#0a66c2]/40 text-[#0a66c2]'
                          : 'border-[#e4e6eb] text-[#555b6e] group-hover:border-[#2a2d3e]/30 group-hover:text-[#2a2d3e]'
                      }`}
                    >
                      <span className="relative h-3 w-3" aria-hidden="true">
                        <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rounded-full bg-current" />
                        <span
                          className={`absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                            isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'
                          }`}
                        />
                      </span>
                    </span>
                  </span>
                </button>
              </h3>

              {/* Smooth CSS Grid-row dropdown panel */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-[360ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    className={`grid gap-8 px-1 pb-8 pt-1 transition-transform duration-[360ms] ease-[cubic-bezier(0.4,0,0.2,1)] sm:grid-cols-12 sm:gap-4 sm:px-3 sm:pb-10 ${
                      isOpen ? 'translate-y-0' : '-translate-y-2'
                    }`}
                  >
                    <div className="sm:col-span-6 sm:col-start-2">
                      <p className="max-w-[54ch] text-[15px] leading-[1.7] text-[#555b6e]">
                        {service.summary}
                      </p>

                      <div className="mt-6">
                        <a
                          href={contactHref}
                          tabIndex={isOpen ? 0 : -1}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(contactHref);
                          }}
                          className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0a66c2] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084e96]"
                        >
                          <span>Inquire about {service.title}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <div className="sm:col-span-5 sm:col-start-8">
                      <p className="text-xs font-semibold text-[#2a2d3e]">Included deliverables</p>
                      <ul className="mt-3 divide-y divide-[#e4e6eb] border-t border-[#e4e6eb]">
                        {service.deliverables.map((item) => (
                          <li key={item} className="py-2.5 text-sm text-[#555b6e]">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
