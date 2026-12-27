import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';

export const Services: React.FC = () => {
  const { config } = useSiteConfig();
  const { services } = config;
  const [expandedId, setExpandedId] = useState<string | null>(
    services[0]?.id ?? null
  );

  const toggleRow = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="service"
      className="relative scroll-mt-24 overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]"
    >
      {/* Header */}
      <div className="relative z-10 mx-auto w-full max-w-[1560px] px-5 pt-20 sm:px-8 md:pt-28 lg:px-12">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
          <div className="max-w-3xl">
            <span className="eyebrow">03 — Services / Role tracks</span>
            <h2 className="mt-5 text-[clamp(2.7rem,7vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.05em]">
              <span className="chrome-text block">What I do</span>
              <span className="block">
                <span className="font-editorial-serif normal-case tracking-[-0.02em] text-[var(--text-secondary)]">
                  with precision
                </span>
                <span className="text-[var(--signal)]">.</span>
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="text-sm font-light leading-relaxed text-[var(--text-muted)] md:text-base">
              Five role tracks across offence, cloud, product and story. Open a track to see
              the instruments and where I plug into a team.
            </p>
            <p className="mt-5 inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-amber)]" aria-hidden="true" />
              Select a track to expand
            </p>
          </div>
        </div>
      </div>

      {/* Accordion tracks */}
      <div className="relative z-10 mt-10 border-t border-[var(--border-hairline)] md:mt-14">
        {services.map((service, idx) => {
          const num = String(idx + 1).padStart(2, '0');
          const isOpen = expandedId === service.id;
          const isProjectsCta = idx < 3;

          return (
            <div
              key={service.id}
              data-open={isOpen ? 'true' : 'false'}
              className={`service-row relative transition-colors duration-500 ease-out ${
                isOpen
                  ? 'bg-[var(--surface-lit)] text-[var(--surface-lit-ink)]'
                  : 'bg-transparent text-[var(--text-primary)]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`service-panel-${service.id}`}
                onClick={() => toggleRow(service.id)}
                className="group relative flex w-full cursor-pointer flex-col gap-4 px-5 py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] sm:px-8 md:flex-row md:items-center md:justify-between md:gap-8 md:px-12 md:py-8"
              >
                <div className="flex min-w-0 items-baseline gap-4 pr-14 sm:pr-16 md:w-[64%] md:gap-9 md:pr-0">
                  <span
                    className={`shrink-0 font-mono text-[11px] tracking-[0.24em] transition-colors duration-300 md:text-xs ${
                      isOpen ? 'text-[var(--surface-lit-ink)]/55' : 'text-[var(--accent)]'
                    }`}
                  >
                    {num}
                  </span>
                  <h3
                    className={`text-[clamp(1.2rem,2.4vw,2.05rem)] font-extrabold uppercase leading-[1.06] tracking-[-0.03em] transition-colors duration-300 ${
                      isOpen ? 'text-[var(--surface-lit-ink)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {service.title}
                  </h3>
                </div>

                <div className="md:flex md:w-[36%] md:items-center md:justify-end md:gap-4">
                  <span
                    className={`hidden font-mono text-[10px] uppercase tracking-[0.24em] transition-colors duration-300 md:inline ${
                      isOpen ? 'text-[var(--surface-lit-ink)]/55' : 'text-[var(--text-subtle)]'
                    }`}
                  >
                    {isOpen ? 'Open track' : 'View track'}
                  </span>
                  <span
                    className={`absolute right-5 top-4 grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-300 sm:right-8 md:static md:h-11 md:w-11 ${
                      isOpen
                        ? 'rotate-45 border-[var(--surface-lit-ink)] bg-[var(--surface-lit-ink)] text-[var(--surface-lit)]'
                        : 'border-[var(--border-hairline)] text-[var(--accent)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)]'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4 md:h-[18px] md:w-[18px]" aria-hidden="true" />
                  </span>
                </div>
              </button>

              <div
                id={`service-panel-${service.id}`}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-6 px-5 pb-8 sm:px-8 md:grid-cols-[0.4fr_0.6fr] md:gap-12 md:px-12 md:pb-10 md:pl-[calc(3rem+2.75rem)] lg:px-12 lg:pl-[3rem]">
                    <div className="flex flex-col gap-3">
                      <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-[var(--surface-lit-ink)]/50">
                        Instruments
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-full border border-[var(--surface-lit-ink)]/20 bg-[var(--surface-lit-ink)]/[0.06] px-3 py-1.5 text-xs font-medium text-[var(--surface-lit-ink)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-6">
                      <p className="max-w-xl text-[15px] font-light leading-relaxed text-[var(--surface-lit-ink-soft)] md:text-base">
                        {service.description}
                      </p>

                      <a
                        href={isProjectsCta ? '#project' : '#contact'}
                        tabIndex={isOpen ? 0 : -1}
                        className="group/cta inline-flex items-center gap-2.5 rounded-full bg-[var(--surface-lit-ink)] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--surface-lit)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--surface-lit-ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-lit)]"
                      >
                        <span>{isProjectsCta ? 'View projects' : 'Discuss role'}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                        />
                      </a>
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
};
