import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight, ContactRound } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { useSiteConfig } from '../../context/SiteContext';
import { downloadVCard } from '../../utils/vcard';
import { usePrefersReducedMotion } from '../../utils/usePrefersReducedMotion';

const HeroPortrait = lazy(() => import('../three/HeroPortrait'));

const PORTRAIT_SRC = '/assets/aistudio/harshal-portrait-v2.jpg';
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const TICKER_ITEMS = [
  'Cybersecurity & SOC / WAPT',
  'Cloud Infrastructure',
  'Full-Stack Engineering',
  'UI/UX & Motion',
  'Technical Video',
];

const PortraitFallback: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
    <div className="relative flex aspect-square h-auto max-h-full w-auto max-w-full items-center justify-center overflow-hidden rounded-[26px] border border-[var(--border-hairline)] bg-[#0d1019] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <img
        src={PORTRAIT_SRC}
        alt=""
        className="h-full w-full object-cover opacity-90"
        style={{ objectPosition: '62% 22%' }}
      />
    </div>
  </div>
);

/** Text that swaps from "Breaks into pixels" → "Deconstructing" as the scroll begins. */
const ScrollCue: React.FC<{
  progress: MotionValue<number>;
  still: boolean;
}> = ({ progress, still }) => {
  const idle = useTransform(progress, [0.04, 0.16], [1, 0]);
  const active = useTransform(progress, [0.04, 0.16], [0, 1]);
  const exitOpacity = useTransform(progress, [0.8, 0.97], [1, 0]);
  return (
    <motion.div
      style={still ? undefined : { opacity: exitOpacity }}
      className="absolute bottom-[4%] right-[2%] z-10 flex flex-col items-end gap-1.5 text-right"
    >
      <span className="relative block h-9 w-px overflow-hidden bg-[var(--border-hairline)]" aria-hidden="true">
        <span className="animate-scroll-line absolute inset-0 origin-top bg-[var(--accent)]" />
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-[var(--text-muted)]">
        Scroll
      </span>
      <span className="relative block h-3.5 w-32 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--accent-amber)]">
        <motion.span
          style={still ? undefined : { opacity: idle }}
          className="absolute right-0 top-0 whitespace-nowrap"
        >
          Breaks into pixels
        </motion.span>
        {!still && (
          <motion.span
            style={{ opacity: active }}
            className="absolute right-0 top-0 whitespace-nowrap"
          >
            Deconstructing
          </motion.span>
        )}
      </span>
    </motion.div>
  );
};

export const Hero: React.FC<{ introDone: boolean }> = ({ introDone }) => {
  const { config } = useSiteConfig();
  const { profile, stats, socials } = config;
  const reduced = usePrefersReducedMotion();
  const still = reduced;
  const revealed = introDone || still;

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (profile.roles.length === 0) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [profile.roles]);

  const sectionRef = React.useRef<HTMLElement>(null);
  // Flow-scroll hero: progress 0 at the top, 1 once the hero has fully
  // scrolled out. The portrait shatters as it leaves and the next section is
  // already sliding in from below — no pinned dead zone between the two.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Left editorial column leaves a touch faster for parallax depth
  const leftOpacity = useTransform(scrollYProgress, [0.32, 0.86], [1, 0.12]);
  const leftY = useTransform(scrollYProgress, [0, 0.9], [0, -68]);
  const leftRotate = useTransform(scrollYProgress, [0, 0.9], [0, -2.4]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.24], [1, 0]);
  const tickerOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  const revealLine = (delay: number) =>
    still
      ? { initial: false as const, animate: { y: '0%' } }
      : {
          initial: { y: '112%' },
          animate: { y: revealed ? '0%' : '112%' },
          transition: { duration: 1.15, delay, ease: EASE_OUT },
        };

  const fadeUp = (delay: number, y = 22) =>
    still
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y },
          animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y },
          transition: { duration: 0.9, delay, ease: EASE_OUT },
        };

  return (
    <section
      id="home"
      ref={sectionRef}
      data-intro-stage={revealed ? 'settled' : 'loading'}
      className="relative bg-[var(--bg-primary)]"
    >
      <div
        className="relative flex h-[100svh] min-h-[620px] w-full flex-col overflow-hidden rounded-b-[28px] bg-[var(--bg-primary)] md:rounded-b-[44px]"
      >
        {/* Atmosphere */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                'linear-gradient(to right, var(--border-subtle) 1px, transparent 1px)',
              backgroundSize: 'calc(100% / 6) 100%',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 56% 58% at 74% 44%, color-mix(in srgb, var(--accent) 17%, transparent), transparent 66%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 42% 42% at 6% 96%, color-mix(in srgb, var(--accent-amber) 10%, transparent), transparent 62%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
        </div>

        <div className="relative mx-auto grid min-h-0 w-full max-w-[1560px] flex-1 grid-cols-1 grid-rows-[auto_1fr] px-5 pt-[76px] sm:px-8 sm:pt-[84px] lg:grid-cols-[1.04fr_0.96fr] lg:grid-rows-1 lg:items-center lg:px-12 lg:pt-0">
          {/* ── Left: editorial identity ─────────────────────────────── */}
          <motion.div
            style={still ? undefined : { opacity: leftOpacity, y: leftY, rotate: leftRotate }}
            className="relative z-10 flex flex-col items-start justify-center pb-3 lg:h-full lg:pb-14 lg:pt-[92px]"
          >
            <motion.div {...fadeUp(0.02, 14)} className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--text-secondary)] backdrop-blur-md md:text-[10px]">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="animate-halo absolute inline-flex h-full w-full rounded-full bg-[var(--accent)]" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                </span>
                {profile.availability}
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-subtle)] sm:inline">
                Portfolio — Vol. 01 / 2026
              </span>
            </motion.div>

            <h1
              aria-label={`${profile.name} — Portfolio`}
              className="mt-3 font-black uppercase text-[var(--text-primary)] md:mt-6"
            >
              <span className="block overflow-hidden pb-[0.07em] -mb-[0.05em]">
                <motion.span
                  aria-hidden="true"
                  {...revealLine(0.08)}
                  className="block text-[clamp(3.05rem,15.6vw,5.2rem)] leading-[0.83] tracking-[-0.055em] will-change-transform lg:text-[clamp(5.2rem,8.7vw,9.4rem)]"
                >
                  HARSHAL
                </motion.span>
              </span>

              <span className="flex flex-wrap items-end gap-x-3 sm:gap-x-5">
                <span className="block overflow-hidden pb-[0.07em] -mb-[0.05em]">
                  <motion.span
                    aria-hidden="true"
                    {...revealLine(0.18)}
                    className="chrome-text block text-[clamp(3.05rem,15.6vw,5.2rem)] leading-[0.83] tracking-[-0.055em] will-change-transform lg:text-[clamp(5.2rem,8.7vw,9.4rem)]"
                  >
                    ROKDE
                  </motion.span>
                </span>
                <motion.span
                  aria-hidden="true"
                  {...(still
                    ? { initial: false as const, animate: { opacity: 1, x: 0 } }
                    : {
                        initial: { opacity: 0, x: -16 },
                        animate: revealed ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 },
                        transition: { duration: 0.95, delay: 0.52, ease: EASE_OUT },
                      })}
                  className="-mb-[0.12em] pb-[0.2em] font-editorial-serif text-[clamp(1.5rem,5.8vw,2.1rem)] leading-none tracking-[-0.02em] text-[var(--accent-amber)] lg:text-[clamp(2.4rem,4vw,4.2rem)]"
                >
                  portfolio<span className="not-italic text-[var(--signal)]">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              {...fadeUp(0.42, 16)}
              className="mt-2.5 flex items-baseline gap-3 font-editorial-serif text-[clamp(1.1rem,4.4vw,1.4rem)] leading-none text-[var(--text-secondary)] md:mt-5 lg:text-[clamp(1.35rem,1.9vw,1.85rem)]"
            >
              <span className="font-mono text-[9px] not-italic uppercase tracking-[0.3em] text-[var(--accent)]">
                01
              </span>
              &ldquo;Precision. Speed. Security-first.&rdquo;
            </motion.p>

            <motion.p
              {...fadeUp(0.52, 18)}
              className="mt-4 hidden max-w-[48ch] text-[14px] font-light leading-[1.7] text-[var(--text-muted)] sm:block md:text-[15px] lg:mt-5"
            >
              {profile.pitch}
            </motion.p>

            {/* Rotating role ticker */}
            <motion.div
              {...fadeUp(0.6, 16)}
              className="mt-2.5 flex max-w-full items-center gap-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--text-muted)] md:mt-4 md:text-[11px] md:tracking-[0.16em]"
            >
              <span className="text-[var(--text-subtle)]">Currently</span>
              <span className="h-px w-5 bg-[var(--border-strong)]" aria-hidden="true" />
              <span className="relative inline-block h-4 min-w-0 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={roleIndex}
                    initial={still ? false : { y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={still ? undefined : { y: -14, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                    className="block truncate whitespace-nowrap font-semibold text-[var(--text-primary)]"
                  >
                    {profile.roles[roleIndex] ?? profile.roles[0]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            {/* Actions */}
            <motion.div
              {...fadeUp(0.68, 18)}
              className="mt-3.5 flex flex-wrap items-center gap-2 md:mt-6 md:gap-2.5"
            >
              <a
                href="#project"
                className="group inline-flex h-10 items-center gap-2 rounded-full bg-[var(--text-primary)] px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--bg-primary)] transition-colors duration-300 hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] md:h-11 md:px-5 md:text-xs"
              >
                Explore work
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <button
                type="button"
                onClick={() => downloadVCard(config)}
                title="Download vCard (.vcf)"
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-hairline)] px-4 text-[11px] font-medium tracking-wide text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] md:h-11 md:px-5 md:text-xs"
              >
                <ContactRound aria-hidden="true" className="h-3.5 w-3.5" />
                Save vCard
              </button>

              <span className="mx-0.5 hidden h-5 w-px bg-[var(--border-hairline)] sm:block" aria-hidden="true" />

              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:inline-flex md:h-11 md:w-11"
              >
                <SiGithub aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:inline-flex md:h-11 md:w-11"
              >
                <FaLinkedin aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </motion.div>

            {/* Proof strip */}
            <motion.dl
              {...fadeUp(0.78, 18)}
              className="mt-3.5 flex w-full max-w-[540px] items-stretch divide-x divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] pt-3 md:mt-6 md:pt-4"
            >
              {stats.slice(0, 3).map((stat) => (
                <div key={stat.id} className="min-w-0 flex-1 px-3 first:pl-0 last:pr-0">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-base font-extrabold tracking-tight text-[var(--text-primary)] sm:text-lg md:text-xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-0.5 font-mono text-[8.5px] uppercase leading-[1.45] tracking-[0.15em] text-[var(--text-subtle)] md:text-[9px]">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* ── Right: 3D portrait plate ─────────────────────────────── */}
          <div className="relative z-10 flex min-h-0 items-center justify-center lg:h-full lg:pl-2">
            <motion.div
              initial={
                still
                  ? false
                  : { opacity: 0, x: '34vw', rotate: 6, scale: 0.92 }
              }
              animate={
                revealed
                  ? { opacity: 1, x: 0, rotate: 0, scale: 1 }
                  : { opacity: 0, x: '34vw', rotate: 6, scale: 0.92 }
              }
              transition={{ duration: 1.35, delay: 0.14, ease: EASE_OUT }}
              className="relative h-full min-h-[190px] w-full max-w-[680px] sm:min-h-[300px] lg:h-[min(74vh,700px)] lg:min-h-[480px]"
            >
              {/* warm/cool aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, color-mix(in srgb, var(--accent) 26%, transparent) 0%, transparent 64%)',
                }}
              />

              {/* crop marks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[2%] inset-y-[4%] z-[5] lg:inset-x-[3%]"
              >
                <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[var(--border-strong)] md:h-5 md:w-5" />
                <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-[var(--border-strong)] md:h-5 md:w-5" />
                <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[var(--border-strong)] md:h-5 md:w-5" />
                <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[var(--border-strong)] md:h-5 md:w-5" />
              </div>

              {/* WebGL plate */}
              <div className="absolute inset-0 z-[1]">
                <Suspense fallback={<PortraitFallback />}>
                  <HeroPortrait progress={scrollYProgress} active={revealed} still={still} />
                </Suspense>
              </div>

              {/* Annotations fade out as the dissolve begins */}
              <motion.div
                style={still ? undefined : { opacity: overlayOpacity }}
                className="pointer-events-none absolute inset-0 z-[6]"
              >
                <div className="absolute left-[3%] top-[5%] flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/55 px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.24em] text-[var(--text-secondary)] backdrop-blur-md md:text-[9px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]" aria-hidden="true" />
                  Fig. 01 — Specimen
                </div>

                <span className="absolute right-[1%] top-1/2 hidden -translate-y-1/2 rotate-90 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.34em] text-[var(--text-subtle)] xl:block">
                  Harshal Rajesh Rokde · 2026
                </span>

                <div className="absolute bottom-[4%] left-[1%] max-w-[250px] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 px-4 py-3 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.75)] backdrop-blur-xl md:bottom-[6%]">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.28em] text-[var(--accent)]">
                    Operator / 001
                  </p>
                  <p className="mt-1.5 text-sm font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                    Cybersecurity · Cloud · Interface
                  </p>
                </div>
              </motion.div>

              <ScrollCue progress={scrollYProgress} still={still} />
            </motion.div>
          </div>
        </div>

        {/* Bottom ticker rail */}
        <motion.div
          style={still ? undefined : { opacity: tickerOpacity }}
          className="marquee-row relative z-10 hidden shrink-0 items-center border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 py-2.5 backdrop-blur-md lg:flex"
        >
          <div className="marquee-track" style={{ '--marquee-duration': '38s' } as React.CSSProperties}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center" aria-hidden="true">
                {TICKER_ITEMS.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="inline-flex items-center gap-5 whitespace-nowrap px-5 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--text-muted)]"
                  >
                    {item}
                    <span className="text-[var(--accent)]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
