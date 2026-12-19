import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { RadialRevealButton } from '../ui/RadialRevealButton';
import { isPlaceholder } from '../ui/TodoBadge';
import { novaReveal } from '../../utils/motion';

const PROJECT_FILTERS = ['All', 'Cybersecurity', '3D & Web', 'Networking'] as const;

export const Projects: React.FC = () => {
  const { config } = useSiteConfig();
  const { projects } = config;
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 sm:py-24 relative scroll-mt-24 border-b border-slate-800/80 bg-[#07090F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          {...novaReveal}
          className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-400">
              CASE STUDIES &amp; PRODUCTS
            </p>
            <h2 className="mt-2 eits-h2 text-white uppercase">
              Portfolio<span className="text-cyan-400">.</span>
            </h2>
            <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
              High-impact engineering builds spanning AI-assisted network compliance auditing, NASA orbital simulation, and enterprise security labs.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeFilter === filter
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                    : 'bg-[#0B0F19] text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        {/* High-Contrast Editorial Showcase Cards */}
        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const hasDemo = !isPlaceholder(project.demoUrl);
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 rounded-2xl bg-[#0B0F19] border border-slate-800 p-5 sm:p-7 hover:-translate-y-1 hover:border-cyan-500/45 transition-all duration-300 hover:shadow-[0_0_32px_-12px_rgba(6,182,212,0.3)]"
                >
                  {/* Thumbnail */}
                  {project.image && (
                    <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {project.award && (
                        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/15 text-[11px] font-mono text-emerald-400">
                          <Trophy className="w-3 h-3 text-amber-400" />
                          <span>{project.award}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Metadata & Impact */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider">
                          {project.category}
                        </span>
                        {project.period && <span>{project.period}</span>}
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                        {project.title}
                      </h3>

                      {project.subtitle && (
                        <p className="text-xs font-mono text-indigo-600 dark:text-violet-400 mt-1">
                          {project.subtitle}
                        </p>
                      )}

                      <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                        {project.description}
                      </p>

                      {project.highlights && project.highlights.length > 0 && (
                        <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          {project.highlights.map((h, hIdx) => (
                            <li key={hIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-slate-100 dark:bg-[#090D16] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        {hasDemo && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-mono font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 transition-colors"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}

                        <RadialRevealButton
                          label="Details & Repo"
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
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
