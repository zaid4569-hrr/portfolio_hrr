import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Trophy } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useSiteConfig } from '../../context/SiteContext';
import { LaptopShowcaseMockup } from '../ui/LaptopShowcaseMockup';
import { RadialRevealButton } from '../ui/RadialRevealButton';
import { isPlaceholder } from '../ui/TodoBadge';

const PROJECT_FILTERS = ['All', 'Cybersecurity', '3D & Web', 'Networking'] as const;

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

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="project"
      className="bg-[var(--bg-primary)] w-full text-[var(--text-primary)] pt-16 md:pt-24 pb-24 px-4 sm:px-6 md:px-16 overflow-x-clip scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Split Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start w-full gap-10 lg:gap-12 mb-12 lg:mb-20">
          <div className="w-full lg:w-7/12">
            <span className="block text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-[var(--text-subtle)] mb-4">
              CASE STUDIES &amp; ENGINEERING BUILDS
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.92] uppercase flex flex-wrap items-baseline gap-x-3 sm:gap-x-4">
              <span className="chrome-text">SELECTED</span>
              <span className="font-editorial-serif text-[var(--text-secondary)] lowercase">
                work
              </span>
            </h2>
          </div>

          <div className="w-full lg:w-4/12 flex flex-col items-start lg:mt-4">
            <p className="text-[var(--text-muted)] text-sm md:text-base font-light leading-relaxed mb-6">
              {profile.pitch}
            </p>
            <a
              href="#credentials"
              className="px-6 py-2.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] font-medium text-xs md:text-sm hover:bg-[var(--accent-hover)] transition-colors inline-flex items-center gap-2"
            >
              <span>View Credentials</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-14 md:mb-20">
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold border border-[var(--accent)]'
                    : 'bg-[var(--bg-card)] text-[var(--text-muted)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-hairline)]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Alternating 2-Column Showcase */}
        <div className="flex flex-col gap-20 lg:gap-32 w-full">
          {filteredProjects.map((project, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const isReversed = idx % 2 === 1;
            const hasDemo = !isPlaceholder(project.demoUrl);
            const hasRepo = !isPlaceholder(project.repoUrl);
            const { main, accent } = splitTitle(project.title);

            return (
              <article
                key={`${activeFilter}-${project.id}`}
                className={`flex flex-col ${
                  isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
                } items-center justify-between gap-10 lg:gap-16 w-full group`}
              >
                {/* Left-Animated Laptop Mockup */}
                <motion.div
                  initial={{ opacity: 0, x: -56 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full lg:w-6/12"
                >
                  <LaptopShowcaseMockup
                    project={project}
                    variant={idx % 2 === 0 ? 'angled' : 'straight'}
                    index={idx}
                  />
                </motion.div>

                {/* Project Text Column */}
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="w-full lg:w-5/12 flex flex-col items-start"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="text-[var(--accent)] text-xs md:text-sm font-bold tracking-widest uppercase">
                      {num}
                    </span>
                    {project.award && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[11px] font-mono text-[var(--text-primary)]">
                        <Trophy className="w-3 h-3" />
                        <span>{project.award}</span>
                      </span>
                    )}
                    {project.period && (
                      <span className="text-[11px] font-mono text-[var(--text-subtle)]">
                        {project.period}
                      </span>
                    )}
                  </div>

                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-[var(--text-primary)] leading-[1.08] uppercase mb-3">
                    {main}{' '}
                    {accent && (
                      <span className="font-editorial-serif text-[var(--text-secondary)]">
                        {accent}
                      </span>
                    )}
                  </h3>

                  {project.subtitle && (
                    <p className="text-xs font-mono text-[var(--text-subtle)] mb-4">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="text-[var(--text-muted)] text-sm md:text-base font-light leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] mb-6">
                      {project.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 text-[9px] text-[var(--accent)]"
                          >
                            ■
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5 mb-7">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    {hasDemo && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] text-xs md:text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors inline-flex items-center gap-2"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {hasRepo && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-full border border-[var(--border-strong)] text-[var(--text-primary)] text-xs md:text-sm hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition-colors inline-flex items-center gap-2"
                      >
                        <SiGithub className="w-3.5 h-3.5" />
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
