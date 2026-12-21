import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, GraduationCap, Briefcase } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { isPlaceholder } from '../ui/TodoBadge';

const CRED_FILTERS = ['All', 'Certificate', 'Hackathon', 'Badge'] as const;

export const Credentials: React.FC = () => {
  const { config } = useSiteConfig();
  const { credentials, experience, education, socials } = config;

  const [activeTab, setActiveTab] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const shelfRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeTab === 'All'
      ? credentials
      : credentials.filter((c) => c.category === activeTab);

  const hasCredly = !isPlaceholder(socials.credly);

  const handleFilterChange = (tab: string) => {
    setActiveTab(tab);
    setActiveIndex(0);
    setProgress(0);
    shelfRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  };

  const handleShelfScroll = () => {
    const el = shelfRef.current;
    if (!el || filtered.length === 0) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setProgress(0);
      setActiveIndex(0);
      return;
    }
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    setProgress(ratio);
    const nextIdx = Math.round(ratio * (filtered.length - 1));
    setActiveIndex(Math.min(filtered.length - 1, Math.max(0, nextIdx)));
  };

  const scrollToCard = (idx: number) => {
    const el = shelfRef.current;
    if (!el || filtered.length === 0) return;
    const clamped = Math.min(filtered.length - 1, Math.max(0, idx));
    setActiveIndex(clamped);

    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - el.offsetLeft,
        behavior: 'smooth'
      });
    }
    const denom = Math.max(1, filtered.length - 1);
    setProgress(filtered.length <= 1 ? 0 : clamped / denom);
  };

  return (
    <section
      id="credentials"
      className="bg-[var(--bg-primary)] w-full text-[var(--text-primary)] py-20 md:py-28 px-4 sm:px-6 md:px-16 scroll-mt-20"
    >
      <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-10">
        {/* Full-Width Certificates Shelf Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="block text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-[var(--text-subtle)] mb-2">
              CERTIFICATES &amp; BADGES
            </span>
            <h2 className="chrome-text text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[0.95]">
              Credentials
            </h2>
          </div>
          <p className="text-[var(--text-muted)] text-sm font-light max-w-md">
            16+ verified certifications, hackathon wins, and technical badges across security, cloud, and engineering.
          </p>
        </div>

        {/* Full-Width Horizontal Certificates Shelf Panel */}
        <div className="w-full min-w-0 flex flex-col rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-4 sm:p-6 gap-4">
          {/* Shelf Top Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {CRED_FILTERS.map((tab) => {
                const isActive = activeTab === tab;
                const label = tab === 'All' ? `All (${credentials.length})` : tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleFilterChange(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold border border-[var(--accent)]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous credential"
                onClick={() => scrollToCard(activeIndex - 1)}
                disabled={activeIndex <= 0}
                className="w-9 h-9 rounded-full border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next credential"
                onClick={() => scrollToCard(activeIndex + 1)}
                disabled={activeIndex >= filtered.length - 1}
                className="w-9 h-9 rounded-full border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Scroll-Snap Carousel */}
          <div
            ref={shelfRef}
            onScroll={handleShelfScroll}
            role="group"
            aria-roledescription="carousel"
            aria-label="Credentials shelf"
            className="flex items-stretch gap-4 py-2 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {filtered.map((cred, idx) => {
              const isActive = idx === activeIndex;
              const hasUrl = !isPlaceholder(cred.url);
              const hasDate = !isPlaceholder(cred.date);

              return (
                <article
                  key={`${activeTab}-${cred.id}`}
                  onClick={() => scrollToCard(idx)}
                  className={`relative shrink-0 snap-start w-[268px] sm:w-[305px] md:w-[330px] flex flex-col justify-between rounded-xl p-5 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--bg-elevated)] border-2 border-[var(--accent)] opacity-100 scale-100'
                      : 'bg-[var(--bg-card)] border border-[var(--border-subtle)] opacity-65 scale-[0.97] hover:opacity-90'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[var(--border-hairline)] text-[10px] font-mono uppercase tracking-wider text-[var(--text-primary)]">
                        <Award className="w-3 h-3" />
                        <span>{cred.category}</span>
                      </span>
                      {cred.score ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-[10px] font-mono font-bold">
                          {cred.score}
                        </span>
                      ) : (
                        hasDate && (
                          <span className="text-[11px] font-mono text-[var(--text-subtle)]">
                            {cred.date}
                          </span>
                        )
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)] leading-snug mb-1.5">
                      {cred.title}
                    </h3>

                    {cred.issuer && (
                      <p className="text-xs font-mono text-[var(--text-muted)] mb-3">
                        {cred.issuer}
                      </p>
                    )}

                    {cred.description && (
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3 mb-4">
                        {cred.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="text-[var(--text-subtle)] truncate">
                      {cred.credentialId || (hasDate ? cred.date : 'Verified')}
                    </span>

                    {hasUrl ? (
                      <a
                        href={cred.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 inline-flex items-center gap-1 text-[var(--accent)] hover:underline font-semibold uppercase tracking-wider"
                      >
                        <span>Verify / View</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="shrink-0 text-[var(--text-subtle)] uppercase tracking-wider">
                        Verified Record
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination Dashes & Counter */}
          <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              {filtered.map((cred, idx) => (
                <button
                  key={cred.id}
                  type="button"
                  aria-label={`Go to ${cred.title}`}
                  onClick={() => scrollToCard(idx)}
                  className={`h-[3px] transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-5 bg-[var(--accent)]'
                      : 'w-2 bg-[var(--border-hairline)] hover:bg-[var(--text-muted)]'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] tracking-[0.2em] text-[var(--text-subtle)] font-mono tabular-nums">
              {filtered.length === 0 ? 0 : activeIndex + 1} / {filtered.length}
            </span>
          </div>

          {/* Progress Readout */}
          <div className="flex items-center gap-4 pt-2 border-t border-[var(--border-subtle)]">
            <span className="text-[10px] tracking-[0.2em] text-[var(--text-subtle)] font-mono uppercase whitespace-nowrap">
              PROGRESS
            </span>
            <div className="flex-1 h-px bg-[var(--border-subtle)] relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-[var(--accent)] transition-all duration-150"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <span className="text-[10px] tracking-[0.2em] text-[var(--text-subtle)] font-mono tabular-nums whitespace-nowrap">
              P {progress.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Continuation Section: Verified Milestones, Leadership, Experience & Education */}
        <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent)] p-6 sm:p-8 md:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border-subtle)]">
            <div>
              <span className="block text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-[var(--text-subtle)] mb-2">
                CREDENTIALS &amp; LEADERSHIP
              </span>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-[var(--text-primary)] leading-[0.98]">
                Verified milestones &amp; impact.
              </h3>
              <p className="text-[var(--text-muted)] text-sm font-light leading-relaxed mt-3 max-w-2xl">
                16+ certifications, hackathon wins, and campus leadership.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              {hasCredly && (
                <a
                  href={socials.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold tracking-[0.14em] uppercase hover:bg-[var(--accent-hover)] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Credly Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              )}
              <a
                href="#contact"
                className="px-6 py-3 rounded-full border border-[var(--border-strong)] text-[var(--text-primary)] text-xs font-bold tracking-[0.14em] uppercase hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition-colors inline-flex items-center justify-center"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 pt-8">
            {/* Experience Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--text-subtle)]">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Experience</span>
              </div>
              {experience.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <h4 className="text-base font-bold text-[var(--text-primary)]">
                      {exp.role}
                    </h4>
                    {exp.badge && (
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)]">
                        {exp.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono text-[var(--text-muted)]">
                    {exp.company} · {exp.period}
                  </p>
                  <ul className="space-y-1.5 pt-1 text-sm text-[var(--text-secondary)]">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-1.5 text-[8px] text-[var(--accent)]">
                          ■
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education Column */}
            <div className="space-y-4 lg:border-l lg:border-[var(--border-subtle)] lg:pl-12">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--text-subtle)]">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education</span>
              </div>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="text-sm pb-4 border-b border-[var(--border-subtle)] last:border-b-0 last:pb-0">
                    <p className="font-bold text-[var(--text-primary)]">{edu.degree}</p>
                    <p className="text-[var(--text-muted)] mt-0.5">{edu.institution}</p>
                    <p className="text-xs font-mono text-[var(--text-subtle)] mt-1">
                      {edu.period}
                      {edu.grade ? ` · ${edu.grade}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
