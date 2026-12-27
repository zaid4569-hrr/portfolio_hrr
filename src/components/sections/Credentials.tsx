import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, Briefcase, GraduationCap } from 'lucide-react';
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
  const pendingIndexRef = useRef<number | null>(null);
  const scrollEndTimerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
      }
    },
    [],
  );

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { All: credentials.length };
    for (const cred of credentials) {
      counts[cred.category] = (counts[cred.category] ?? 0) + 1;
    }
    return counts;
  }, [credentials]);

  const filtered =
    activeTab === 'All'
      ? credentials
      : credentials.filter((c) => c.category === activeTab);

  const hasCredly = !isPlaceholder(socials.credly);

  const clearScrollLock = () => {
    pendingIndexRef.current = null;
    if (scrollEndTimerRef.current !== null) {
      window.clearTimeout(scrollEndTimerRef.current);
      scrollEndTimerRef.current = null;
    }
  };

  const handleFilterChange = (tab: string) => {
    clearScrollLock();
    setActiveTab(tab);
    setActiveIndex(0);
    setProgress(0);
    shelfRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  };

  const handleShelfScroll = () => {
    const el = shelfRef.current;
    if (!el || filtered.length === 0) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const ratio = maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    setProgress(ratio);

    // A button/dot click owns the active index while its smooth scroll is settling.
    if (pendingIndexRef.current !== null) {
      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
      }
      scrollEndTimerRef.current = window.setTimeout(() => {
        pendingIndexRef.current = null;
        scrollEndTimerRef.current = null;
      }, 160);
      return;
    }

    // Nothing overflows the shelf: buttons still drive the index directly.
    if (maxScroll <= 0) return;

    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length === 0) return;

    // Snap each card's left edge against the scroll offset instead of interpolating
    // across the whole scroll range — a few wide cards can fill the shelf and a ratio
    // would otherwise jump straight to the last card on the first scroll step.
    // The trailing spacer in the shelf lets the last card align with the start too.
    const base = cards[0].offsetLeft - el.offsetLeft;
    const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
    const nextIdx = step > 0 ? Math.round((el.scrollLeft - base) / step) : 0;
    setActiveIndex(Math.min(cards.length - 1, Math.max(0, nextIdx)));
  };

  const scrollToCard = (idx: number) => {
    const el = shelfRef.current;
    if (!el || filtered.length === 0) return;
    const clamped = Math.min(filtered.length - 1, Math.max(0, idx));
    setActiveIndex(clamped);

    const denom = Math.max(1, filtered.length - 1);
    setProgress(filtered.length <= 1 ? 0 : clamped / denom);

    const card = el.children[clamped] as HTMLElement | undefined;
    if (!card) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const target = Math.min(Math.max(0, card.offsetLeft - el.offsetLeft), maxScroll);
    if (Math.abs(el.scrollLeft - target) < 1) return;

    pendingIndexRef.current = clamped;
    if (scrollEndTimerRef.current !== null) {
      window.clearTimeout(scrollEndTimerRef.current);
    }
    // Safety release in case no scroll events fire for this target.
    scrollEndTimerRef.current = window.setTimeout(() => {
      pendingIndexRef.current = null;
      scrollEndTimerRef.current = null;
    }, 900);

    el.scrollTo({
      left: target,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="credentials"
      className="relative w-full scroll-mt-24 overflow-hidden bg-[var(--bg-primary)] px-5 py-20 text-[var(--text-primary)] sm:px-8 md:py-28 lg:px-12"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 42% at 6% 8%, color-mix(in srgb, var(--accent-amber) 8%, transparent), transparent 64%)'
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1560px] flex-col gap-8 md:gap-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
          <div className="max-w-3xl">
            <span className="eyebrow">05 — Credentials / On the record</span>
            <h2 className="mt-5 text-[clamp(2.7rem,7vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.05em]">
              <span className="chrome-text block">Credentials</span>
              <span className="block">
                <span className="font-editorial-serif normal-case tracking-[-0.02em] text-[var(--text-secondary)]">
                  &amp; milestones
                </span>
                <span className="-ml-[0.07em] text-[var(--signal)]">.</span>
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-[var(--text-muted)] md:text-base lg:pb-2">
            16+ verified certifications, hackathon wins, and technical badges across security,
            cloud, and engineering.
          </p>
        </div>

        {/* Horizontal credentials shelf */}
        <div className="flex w-full min-w-0 flex-col gap-5 rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-6 md:p-8">
          {/* Shelf controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter credentials by type"
            >
              {CRED_FILTERS.map((tab) => {
                const isActive = activeTab === tab;
                const count = filterCounts[tab] ?? 0;
                return (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleFilterChange(tab)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      isActive
                        ? 'border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--accent-contrast)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{tab}</span>
                    <span className={isActive ? 'opacity-70' : 'text-[var(--text-subtle)]'}>
                      {String(count).padStart(2, '0')}
                    </span>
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
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--bg-card-hover)] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next credential"
                onClick={() => scrollToCard(activeIndex + 1)}
                disabled={activeIndex >= filtered.length - 1}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--bg-card-hover)] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scroll-snap carousel */}
          <div
            ref={shelfRef}
            onScroll={handleShelfScroll}
            role="group"
            aria-roledescription="carousel"
            aria-label="Credentials shelf"
            className="flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto py-2 after:pointer-events-none after:block after:w-[calc(100%-272px)] after:shrink-0 after:content-[''] sm:after:w-[calc(100%-308px)] md:after:w-[calc(100%-336px)] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {filtered.map((cred, idx) => {
              const isActive = idx === activeIndex;
              const hasUrl = !isPlaceholder(cred.url);
              const hasDate = !isPlaceholder(cred.date);

              return (
                <article
                  key={`${activeTab}-${cred.id}`}
                  onClick={() => scrollToCard(idx)}
                  className={`relative flex w-[272px] shrink-0 cursor-pointer snap-start flex-col justify-between rounded-[20px] p-5 transition-all duration-300 sm:w-[308px] sm:p-6 md:w-[336px] ${
                    isActive
                      ? 'scale-100 border border-[var(--accent)] bg-[var(--bg-elevated)] opacity-100 shadow-[0_28px_60px_-36px_rgba(0,0,0,0.75)]'
                      : 'scale-[0.97] border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 opacity-65 hover:opacity-90'
                  }`}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className={`font-mono text-[10px] tracking-[0.2em] ${
                            isActive ? 'text-[var(--accent)]' : 'text-[var(--text-subtle)]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--text-primary)]">
                          <Award className="h-3 w-3" aria-hidden="true" />
                          <span>{cred.category}</span>
                        </span>
                      </span>
                      {cred.score ? (
                        <span className="rounded-full bg-[var(--accent-amber)] px-2.5 py-1 font-mono text-[10px] font-bold text-[var(--accent-contrast)]">
                          {cred.score}
                        </span>
                      ) : (
                        hasDate && (
                          <span className="font-mono text-[10.5px] text-[var(--text-subtle)]">
                            {cred.date}
                          </span>
                        )
                      )}
                    </div>

                    <h3 className="mb-1.5 text-lg font-extrabold leading-snug tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                      {cred.title}
                    </h3>

                    {cred.issuer && (
                      <p className="mb-3 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                        {cred.issuer}
                      </p>
                    )}

                    {cred.description && (
                      <p className="mb-4 line-clamp-3 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                        {cred.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 font-mono text-[10px]">
                    <span className="truncate text-[var(--text-subtle)]">
                      {cred.credentialId || (hasDate ? cred.date : 'Verified')}
                    </span>

                    {hasUrl ? (
                      <a
                        href={cred.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex shrink-0 items-center gap-1 font-semibold uppercase tracking-[0.14em] text-[var(--accent)] hover:underline"
                      >
                        <span>Verify / View</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="shrink-0 uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                        Verified record
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination dashes + counter */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {filtered.map((cred, idx) => (
                <button
                  key={cred.id}
                  type="button"
                  aria-label={`Go to ${cred.title}`}
                  onClick={() => scrollToCard(idx)}
                  className={`h-[3px] cursor-pointer rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-6 bg-[var(--accent)]'
                      : 'w-2.5 bg-[var(--border-hairline)] hover:bg-[var(--text-muted)]'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] tabular-nums tracking-[0.2em] text-[var(--text-subtle)]">
              {filtered.length === 0 ? 0 : activeIndex + 1} / {filtered.length}
            </span>
          </div>

          {/* Progress readout */}
          <div className="flex items-center gap-4 border-t border-[var(--border-subtle)] pt-4">
            <span className="whitespace-nowrap font-mono text-[9.5px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
              Scroll depth
            </span>
            <div className="relative h-px flex-1 overflow-hidden bg-[var(--border-subtle)]">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-amber)] transition-all duration-150"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <span className="whitespace-nowrap font-mono text-[9.5px] uppercase tabular-nums tracking-[0.24em] text-[var(--text-subtle)]">
              {Math.round(progress * 100)}%
            </span>
          </div>
        </div>

        {/* Verified milestones, leadership, experience & education */}
        <div className="relative overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 md:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-70"
          />

          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Credentials &amp; leadership</span>
              <h3 className="mt-4 text-[clamp(1.9rem,4vw,3.2rem)] font-black leading-[0.95] tracking-[-0.04em] text-[var(--text-primary)]">
                <span className="chrome-text">Verified milestones</span>{' '}
                <span className="font-editorial-serif normal-case tracking-[-0.02em] text-[var(--text-secondary)]">
                  &amp; impact
                </span>
                <span className="text-[var(--signal)]">.</span>
              </h3>
              <p className="mt-3 max-w-xl text-sm font-light leading-relaxed text-[var(--text-muted)]">
                16+ certifications, hackathon wins, and campus leadership — alongside the
                academic track they run on.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              {hasCredly && (
                <a
                  href={socials.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-contrast)] transition-colors duration-300 hover:bg-[var(--accent-hover)]"
                >
                  <span>Credly profile</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-2 lg:gap-12">
            {/* Experience */}
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 place-items-center rounded-full border border-[var(--border-hairline)] text-[var(--accent)]"
                >
                  <Briefcase className="h-3.5 w-3.5" />
                </span>
                <span>01 — Experience</span>
              </div>

              {experience.map((exp) => (
                <div key={exp.id} className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold tracking-tight text-[var(--text-primary)] md:text-lg">
                      {exp.role}
                    </h4>
                    {exp.badge && (
                      <span className="rounded-full border border-[var(--accent-amber)]/45 bg-[var(--accent-amber)]/10 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--accent-amber)]">
                        {exp.badge}
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    {exp.company} · {exp.period}
                  </p>
                  <ul className="space-y-2 pt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="space-y-5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-12">
              <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 place-items-center rounded-full border border-[var(--border-hairline)] text-[var(--accent-amber)]"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>
                <span>02 — Education</span>
              </div>

              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="border-b border-[var(--border-subtle)] pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <p className="text-sm font-bold leading-snug text-[var(--text-primary)]">
                        {edu.degree}
                      </p>
                      {edu.grade && (
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                          {edu.grade}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[13px] text-[var(--text-muted)]">{edu.institution}</p>
                    <p className="mt-1.5 font-mono text-[10.5px] tracking-[0.06em] text-[var(--text-subtle)]">
                      {edu.period}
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
