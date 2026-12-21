import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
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
      className="bg-[var(--bg-primary)] text-[var(--text-primary)] pt-16 md:pt-24 pb-0 px-4 sm:px-6 md:px-16 flex flex-col relative overflow-hidden scroll-mt-20"
    >
      <div className="flex flex-col items-end justify-end w-full pb-10 md:pb-12">
        <span className="text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-[var(--text-subtle)] mb-3">
          CAPABILITIES &amp; ROLE TRACKS
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] text-right uppercase">
          <span className="block chrome-text">WHAT I DO</span>
          <span className="block chrome-text">SERVICES</span>
        </h2>
      </div>

      <div className="z-10 relative -mx-4 sm:-mx-6 md:-mx-16 border-t border-[var(--border-hairline)]">
        {services.map((service, idx) => {
          const num = String(idx + 1).padStart(2, '0');
          const isOpen = expandedId === service.id;
          const isProjectsCta = idx < 3;

          return (
            <div
              key={service.id}
              className={`service-row relative py-5 md:py-7 px-4 sm:px-6 md:px-16 transition-colors duration-500 ease-out ${
                isOpen
                  ? 'bg-[var(--surface-lit)] text-[var(--surface-lit-ink)]'
                  : 'bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-card)]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`service-panel-${service.id}`}
                onClick={() => toggleRow(service.id)}
                className="w-full text-left flex flex-col lg:flex-row justify-between items-start gap-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm cursor-pointer"
              >
                <div className="flex items-start justify-between w-full lg:w-1/2 gap-3">
                  <div className="flex items-start gap-4 md:gap-14 w-full min-w-0">
                    <span
                      className={`text-lg md:text-3xl font-medium leading-none pt-0.5 transition-colors duration-300 ${
                        isOpen
                          ? 'text-[var(--surface-lit-ink)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {num}
                    </span>
                    <h3
                      className={`text-sm sm:text-base md:text-xl lg:text-2xl font-black uppercase tracking-wide leading-tight transition-colors duration-300 ${
                        isOpen
                          ? 'text-[var(--surface-lit-ink)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <span className="flex items-center shrink-0 lg:hidden pt-0.5">
                    <ArrowRight
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isOpen
                          ? 'text-[var(--surface-lit-ink)] -rotate-45'
                          : 'text-[var(--accent)] rotate-45'
                      }`}
                    />
                  </span>
                </div>

                <div className="hidden lg:flex items-center justify-end w-1/2">
                  <ArrowRight
                    className={`w-9 h-9 transition-transform duration-300 ${
                      isOpen
                        ? 'text-[var(--surface-lit-ink)] -rotate-45'
                        : 'text-[var(--accent)] rotate-45'
                    }`}
                  />
                </div>
              </button>

              <div
                id={`service-panel-${service.id}`}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pt-6 md:pt-8 pb-2 flex flex-col lg:flex-row justify-between gap-8 lg:gap-12 pl-0 md:pl-[4.5rem] lg:pl-[5.5rem]">
                    <div className="w-full lg:w-5/12">
                      <ul
                        className={`text-sm md:text-base font-light space-y-2.5 ${
                          isOpen
                            ? 'text-[var(--surface-lit-ink-soft)]'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {service.tags.map((tag) => (
                          <li key={tag} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 text-[10px] opacity-80 ${
                                isOpen
                                  ? 'text-[var(--surface-lit-ink)]'
                                  : 'text-[var(--accent)]'
                              }`}
                            >
                              ■
                            </span>
                            <span>{tag}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="w-full lg:w-6/12 flex flex-col items-start gap-6">
                      <p
                        className={`text-base md:text-lg leading-relaxed max-w-xl font-light ${
                          isOpen
                            ? 'text-[var(--surface-lit-ink-soft)]'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {service.description}
                      </p>

                      <a
                        href={isProjectsCta ? '#project' : '#contact'}
                        tabIndex={isOpen ? 0 : -1}
                        className="font-bold uppercase tracking-wider text-xs md:text-sm px-6 py-3 border transition-opacity duration-200 hover:opacity-90 inline-flex items-center gap-2.5 bg-[var(--surface-lit-ink)] text-[var(--surface-lit)] border-[var(--surface-lit-ink)]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 border-t border-l border-current"
                        />
                        <span>{isProjectsCta ? 'VIEW PROJECTS' : 'DISCUSS ROLE'}</span>
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 border-b border-r border-current"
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
