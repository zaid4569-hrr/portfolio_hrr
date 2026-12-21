import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useSiteConfig } from '../../context/SiteContext';

interface HighlightWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  isEmphasis: boolean;
}

const HighlightWord: React.FC<HighlightWordProps> = ({
  word,
  index,
  total,
  progress,
  reducedMotion,
  isEmphasis
}) => {
  const start = (index / total) * 0.85;
  const end = Math.min(1, start + 0.18);
  const animatedOpacity = useTransform(progress, [start, end], [0.28, 1]);

  return (
    <motion.span
      style={{ opacity: reducedMotion ? 1 : animatedOpacity }}
      className={isEmphasis ? 'font-semibold text-[var(--text-primary)]' : ''}
    >
      {word}{' '}
    </motion.span>
  );
};

const EMPHASIS_TOKENS = new Set([
  'OWASP',
  'NetGuard',
  'AI',
  'SIH',
  '2026',
  'HYPERTHON',
  'AstraNova)',
  'GeeksforGeeks',
  'Campus',
  'Mantri,',
  'security,',
  'cloud,',
  'engineering.'
]);

export const About: React.FC = () => {
  const { config } = useSiteConfig();
  const { profile, stats, education } = config;
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'center 0.45']
  });

  const bioWords = useMemo(
    () => profile.aboutBio.trim().split(/\s+/),
    [profile.aboutBio]
  );

  const allSkills = useMemo(
    () => config.skills.flatMap((cat) => cat.items),
    [config.skills]
  );

  const marqueeRows = useMemo(() => {
    const row1 = [
      ...(config.skills[0]?.items ?? []),
      ...(config.skills[1]?.items ?? [])
    ];
    const row2 = config.skills[2]?.items ?? [];
    const row3 = [
      ...(config.skills[3]?.items ?? []),
      ...(config.skills[4]?.items ?? [])
    ];

    return [
      { items: row1, duration: '52s', direction: 'normal' as const },
      { items: row2, duration: '46s', direction: 'reverse' as const },
      { items: row3, duration: '58s', direction: 'normal' as const }
    ];
  }, [config.skills]);

  const primaryEdu = education[0];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[var(--bg-primary)] text-[var(--text-primary)] pt-24 pb-0 px-4 sm:px-6 md:px-16 flex flex-col justify-center relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto w-full z-10 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 md:gap-12 lg:gap-20 items-center">
          <div className="flex flex-col items-center lg:items-start">
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-[var(--text-subtle)] mb-4 md:mb-6">
              ABOUT ME
            </span>
            <h2 className="text-[20vw] sm:text-[16vw] md:text-[9rem] lg:text-[11rem] xl:text-[12.5rem] font-black tracking-tighter chrome-text leading-[0.85] select-none">
              Intro
            </h2>
          </div>

          <div className="relative bg-[var(--bg-card)] backdrop-blur-md px-5 py-7 md:p-10 lg:p-12 rounded-3xl border border-[var(--border-subtle)] hover:bg-[var(--bg-card-hover)] transition-colors duration-300 text-left">
            <p
              lang="en"
              className="text-[var(--text-secondary)] text-[15px] sm:text-base md:text-lg lg:text-xl leading-[1.7] md:leading-relaxed font-light text-pretty"
            >
              {bioWords.map((word, idx) => (
                <HighlightWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={bioWords.length}
                  progress={scrollYProgress}
                  reducedMotion={prefersReducedMotion}
                  isEmphasis={EMPHASIS_TOKENS.has(word)}
                />
              ))}
            </p>

            <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] grid grid-cols-2 sm:grid-cols-4 gap-5">
              {stats.map((stat) => (
                <div key={stat.id} className="min-w-0">
                  <p className="text-xl sm:text-2xl font-black tracking-tight text-[var(--text-primary)]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[var(--text-secondary)] truncate">
                    {stat.label}
                  </p>
                  {stat.sublabel && (
                    <p className="mt-0.5 text-[10px] font-mono text-[var(--text-subtle)] truncate">
                      {stat.sublabel}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {primaryEdu && (
              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] font-mono">
                <span>
                  {primaryEdu.degree} · {primaryEdu.institution}
                </span>
                <span className="text-[var(--text-subtle)]">{profile.location}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="relative mt-auto -mx-4 sm:-mx-6 md:-mx-16 pt-10 pb-6 bg-[var(--bg-marquee)] border-t border-[var(--border-subtle)]">
        <div className="flex items-center gap-4 px-4 sm:px-6 md:px-16 mb-6">
          <span className="text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-[var(--text-subtle)] whitespace-nowrap">
            THE STACK
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent" />
        </div>

        <ul className="sr-only">
          {allSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <div className="flex flex-col gap-2.5 md:gap-3">
          {marqueeRows.map((row, rowIdx) => {
            const repeated = [...row.items, ...row.items, ...row.items, ...row.items];
            return (
              <div key={rowIdx} className="marquee-row" aria-hidden="true">
                <div
                  className="marquee-track"
                  style={
                    {
                      '--marquee-duration': row.duration,
                      '--marquee-direction': row.direction
                    } as React.CSSProperties
                  }
                >
                  {repeated.map((skill, idx) => (
                    <span
                      key={`${rowIdx}-${skill}-${idx}`}
                      className="mx-1 md:mx-1.5 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 md:px-5 md:py-2.5 text-[13px] md:text-[15px] font-medium tracking-wide text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--text-subtle)]" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
