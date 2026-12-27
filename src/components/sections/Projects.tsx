import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Trophy } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useSiteConfig } from '../../context/SiteContext';
import { LaptopShowcaseMockup } from '../ui/LaptopShowcaseMockup';
import { RadialRevealButton } from '../ui/RadialRevealButton';
import { isPlaceholder } from '../ui/TodoBadge';

const splitTitle = (title: string): { main: string; accent: string } => {
  const parts = title.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { main: title, accent: '' };
  }
  const accent = parts.pop() || '';
  return { main: parts.join(' '), accent: accent.toLowerCase() };
};

export const Projects: React.FC = () => {
  const { config } = useSiteConfig();
  const { projects, profile } = config;
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const { filters, filterCounts } = useMemo(() => {
    const counts: Record<string, number> = { All: projects.length };
    const categories: string[] = [];
    for (const project of projects) {
      if (!categories.includes(project.category)) categories.push(project.category);
      counts[project.category] = (counts[project.category] ?? 0) + 1;
    }
    return { filters: ['All', ...categories], filterCounts: counts };
  }, [projects]);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="project"
      className="relative w-full scroll-mt-24 overflow-x-clip bg-[var(--bg-primary)] px-5 py-20 text-[var(--text-primary)] sm:px-8 md:py-28 lg:px-12"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 44% 36% at 92% 4%, color-mix(in srgb, var(--accent-amber) 9%, transparent), transparent 64%)'
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1560px]">
        {/* Section header */}
        <div className="mb-10 flex w-full flex-col justify-between gap-8 md:mb-14 lg:flex-row lg:items-end lg:gap-14">
          <div className="max-w-3xl">
            <span className="eyebrow">04 — Case studies / Selected work</span>
            <h2 className="mt-5 flex flex-wrap items-baseline gap-x-3 text-[clamp(2.7rem,7vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.05em] sm:gap-x-5">
              <span className="chrome-text">Selected</span>
              <span>
                <span className="font-editorial-serif normal-case tracking-[-0.02em] text-[var(--text-secondary)]">
                  work
                </span>
                <span className="text-[var(--signal)]">.</span>
              </span>
            </h2>
          </div>

          <div className="flex w-full max-w-md flex-col items-start lg:pb-1">
            <p className="mb-6 text-sm font-light leading-relaxed text-[var(--text-muted)] md:text-base">
              {profile.pitch}
            </p>
            <a
              href="#credentials"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-contrast)] transition-colors duration-300 hover:bg-[var(--accent-hover)]"
            >
              <span>View credentials</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Filter rail */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-subtle)] py-4 md:mb-16">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              const count = filterCounts[filter] ?? 0;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--accent-contrast)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{filter}</span>
                  <span className={isActive ? 'opacity-70' : 'text-[var(--text-subtle)]'}>
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
            Showing {String(filteredProjects.length).padStart(2, '0')} /{' '}
            {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        {/* Alternating showcase */}
        <div className="flex w-full flex-col gap-20 md:gap-24 lg:gap-28">
          {filteredProjects.map((project, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const isReversed = idx % 2 === 1;
            const hasDemo = !isPlaceholder(project.demoUrl);
            const hasRepo = !isPlaceholder(project.repoUrl);
            const { main, accent } = splitTitle(project.title);

            return (
              <article
                key={`${activeFilter}-${project.id}`}
                className={`group flex w-full flex-col items-center justify-between gap-8 lg:gap-16 ${
                  isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
                }`}
              >
                {/* Laptop mockup */}
                <motion.div
                  initial={{ opacity: 0, x: isReversed ? 48 : -48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full lg:w-[54%]"
                >
                  <LaptopShowcaseMockup
                    project={project}
                    variant={idx % 2 === 0 ? 'angled' : 'straight'}
                    index={idx}
                  />
                </motion.div>

                {/* Copy column */}
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="flex w-full flex-col items-start lg:w-[42%]"
                >
                  <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em]">
                    <span className="text-[var(--accent)]">{num}</span>
                    <span aria-hidden="true" className="h-px w-5 bg-[var(--border-strong)]" />
                    <span className="text-[var(--text-secondary)]">{project.category}</span>
                    {project.period && (
                      <span className="text-[var(--text-subtle)]">· {project.period}</span>
                    )}
                  </div>

                  {project.award && (
                    <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-amber)]/45 bg-[var(--accent-amber)]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-amber)]">
                      <Trophy className="h-3 w-3" aria-hidden="true" />
                      <span>{project.award}</span>
                    </span>
                  )}

                  <h3 className="mb-3 text-[clamp(2rem,3.6vw,3.2rem)] font-black uppercase leading-[0.98] tracking-[-0.045em] text-[var(--text-primary)]">
                    {main}{' '}
                    {accent && (
                      <span className="font-editorial-serif normal-case tracking-[-0.02em] text-[var(--text-secondary)]">
                        {accent}
                      </span>
                    )}
                    <span className="-ml-[0.08em] text-[var(--signal)]">.</span>
                  </h3>

                  {project.subtitle && (
                    <p className="mb-4 font-mono text-[11px] leading-relaxed tracking-[0.06em] text-[var(--text-subtle)] md:text-xs">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="mb-5 text-sm font-light leading-relaxed text-[var(--text-muted)] md:text-[15px]">
                    {project.description}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="mb-6 space-y-2.5 text-[13px] leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {project.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mb-7 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-mono text-[10.5px] text-[var(--text-secondary)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {hasDemo && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-contrast)] transition-colors duration-300 hover:bg-[var(--accent-hover)] md:text-[13px]"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        />
                      </a>
                    )}

                    {hasRepo && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] md:text-[13px]"
                      >
                        <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}

                    <RadialRevealButton
                      label="Architecture"
                      projectTitle={project.title}
                      projectSubtitle={project.subtitle}
                      projectDescription={project.description}
                      problem={project.problem}
                      architecture={project.architecture}
                      highlights={project.highlights}
                      tags={project.tags}
                      demoUrl={project.demoUrl}
                      repoUrl={project.repoUrl}
                    />
                  </div>
                </motion.div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
