import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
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
  const animatedOpacity = useTransform(progress, [start, end], [0.24, 1]);

  return (
    <motion.span
      style={{ opacity: reducedMotion ? 1 : animatedOpacity }}
      className={
        isEmphasis
          ? 'font-semibold text-[var(--text-primary)] underline decoration-[var(--accent)]/60 decoration-1 underline-offset-[5px]'
          : ''
      }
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
  const { profile, stats, education, socials } = config;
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

  const primaryEdu = education[0];
  const portraitSrc = profile.fullPortrait || profile.avatar;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-[var(--bg-primary)] px-5 pb-20 pt-20 text-[var(--text-primary)] sm:px-8 md:pb-28 md:pt-28 lg:px-12"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 48% at 8% 12%, color-mix(in srgb, var(--accent) 11%, transparent), transparent 64%), radial-gradient(ellipse 40% 44% at 96% 92%, color-mix(in srgb, var(--accent-amber) 8%, transparent), transparent 66%)'
          }}
        />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border-subtle) 1px, transparent 1px)',
            backgroundSize: 'calc(100% / 6) 100%'
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1560px]">
        {/* Section header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
          <div className="max-w-3xl">
            <span className="eyebrow">01 — About / The operator</span>
            <h2 className="mt-5 text-[clamp(2.7rem,7vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.05em]">
              <span className="chrome-text block">Behind the</span>
              <span className="block">
                <span className="font-editorial-serif normal-case tracking-[-0.02em] text-[var(--text-secondary)]">
                  terminal
                </span>
                <span className="text-[var(--signal)]">.</span>
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm font-light leading-relaxed text-[var(--text-muted)] md:text-base lg:pb-2">
            Half security operator, half builder. I audit the system, then ship the interface
            that makes it make sense.
          </p>
        </div>

        {/* Dossier grid */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 md:mt-16 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
          {/* Portrait plate */}
          <figure className="relative mx-auto w-full max-w-[440px] lg:sticky lg:top-28 lg:mx-0">
            <div className="group relative overflow-hidden rounded-[26px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-[0_40px_80px_-46px_rgba(0,0,0,0.85)]">
              <img
                src={portraitSrc}
                alt={`${profile.name} — ${profile.title}`}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-[center_22%] saturate-[0.88] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.035]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080a07]/85 via-[#080a07]/10 to-transparent"
              />

              {/* crop marks */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-4 z-[2]">
                <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-white/45" />
                <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-white/45" />
                <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-white/45" />
                <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-white/45" />
              </div>

              <span className="absolute left-5 top-5 z-[3] inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#080a07]/55 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-[#ede8dc] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e67347]" aria-hidden="true" />
                Fig. 00 — The operator
              </span>

              <figcaption className="absolute inset-x-0 bottom-0 z-[3] flex items-end justify-between gap-4 p-5 md:p-6">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-[#82b49c]">
                    {profile.availability}
                  </p>
                  <p className="mt-1.5 text-xl font-extrabold uppercase leading-none tracking-[-0.02em] text-[#ede8dc] md:text-2xl">
                    {profile.name}
                  </p>
                  <p className="mt-1.5 text-xs text-[#cec7b7]">
                    {profile.degreeShort || 'B.Tech CSE (2025–2029)'}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="mb-1 hidden font-editorial-serif text-3xl leading-none text-[#d8a96b] sm:block"
                >
                  HR.
                </span>
              </figcaption>
            </div>

            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                {profile.location}
              </span>
              <span>Plate 00 · 2026</span>
            </figcaption>
          </figure>

          {/* Bio + proof */}
          <div className="flex flex-col">
            <div className="relative">
              <span
                aria-hidden="true"
                className="font-editorial-serif pointer-events-none absolute -left-1 -top-10 hidden select-none text-[10rem] leading-none text-[var(--accent)]/10 lg:block"
              >
                &ldquo;
              </span>
              <p
                lang="en"
                className="relative text-pretty text-[16px] font-light leading-[1.8] text-[var(--text-secondary)] sm:text-[17px] md:text-[19px] lg:text-[21px] lg:leading-[1.72]"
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
            </div>

            {/* Stats 2×2 */}
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--border-subtle)] md:mt-12">
              {stats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className="group relative flex min-w-0 flex-col bg-[var(--bg-primary)] p-5 transition-colors duration-300 hover:bg-[var(--bg-elevated)] md:p-6"
                >
                  <span className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.26em] text-[var(--text-subtle)]">
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-60 transition-opacity group-hover:opacity-100"
                    />
                  </span>
                  <dt className="order-2 mt-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    {stat.label}
                  </dt>
                  <dd className="chrome-text order-1 text-[clamp(1.65rem,3.2vw,2.6rem)] font-black leading-none tracking-[-0.045em]">
                    {stat.value}
                  </dd>
                  {stat.sublabel && (
                    <dd className="order-3 mt-1 font-mono text-[10px] leading-snug text-[var(--text-subtle)]">
                      {stat.sublabel}
                    </dd>
                  )}
                </div>
              ))}
            </dl>

            {/* Education strip */}
            {primaryEdu && (
              <div className="mt-6 flex flex-col gap-4 rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
                <div className="flex min-w-0 items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--accent)]"
                  >
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-[var(--text-subtle)]">
                      Currently studying
                    </p>
                    <p className="mt-1.5 text-sm font-bold leading-snug text-[var(--text-primary)] md:text-base">
                      {primaryEdu.degree}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)] md:text-[13px]">
                      {primaryEdu.institution}
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--border-hairline)] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)] sm:self-center">
                  {primaryEdu.grade || 'Pursuing'}
                </span>
              </div>
            )}

            {/* LinkedIn — the full résumé lives there */}
            {socials.linkedin && (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 flex items-center justify-between gap-4 rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-4 transition-colors duration-300 hover:border-[var(--accent)] md:px-6"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--accent)]"
                  >
                    <FaLinkedin className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.26em] text-[var(--text-subtle)]">
                      Experience · roles · recommendations
                    </span>
                    <span className="mt-1 block text-sm font-bold leading-snug text-[var(--text-primary)] md:text-[15px]">
                      More about me on LinkedIn
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                />
              </a>
            )}
          </div>
        </div>

        {/* Full skills list for assistive tech & SEO (visual stack lives in the 3D orbit section) */}
        <ul className="sr-only">
          {allSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};
