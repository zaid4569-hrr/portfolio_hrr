import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ContactRound } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { downloadVCard } from '../../utils/vcard';

export type IntroStage =
  | 'forming-bang'
  | 'show-harshal'
  | 'morphing-portfolio'
  | 'settled';

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getIsMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 640;
}

const TARGET_WORD = 'PORTFOLIO';
const SOURCE_WORD = 'HARSHAL';

export const Hero: React.FC = () => {
  const { config } = useSiteConfig();
  const { profile } = config;

  const [stage, setStage] = useState<IntroStage>(() =>
    getPrefersReducedMotion() ? 'settled' : 'forming-bang',
  );
  const [isMobile, setIsMobile] = useState<boolean>(() => getIsMobileViewport());
  const [showImpact, setShowImpact] = useState<boolean>(false);
  const [morphProgress, setMorphProgress] = useState<number>(() =>
    getPrefersReducedMotion() ? TARGET_WORD.length : 0,
  );
  const [roleIndex, setRoleIndex] = useState<number>(0);

  const timersRef = useRef<number[]>([]);

  const clearIntroTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
      window.clearInterval(id);
    }
    timersRef.current = [];
  }, []);

  const skipIntro = useCallback(() => {
    clearIntroTimers();
    setMorphProgress(TARGET_WORD.length);
    setStage('settled');
  }, [clearIntroTimers]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.introStage = stage;
    window.dispatchEvent(new CustomEvent('harshal:intro-stage', { detail: stage }));
  }, [stage]);

  useEffect(() => {
    if (profile.roles.length === 0) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [profile.roles]);

  useEffect(() => {
    if (stage === 'settled') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault();
        skipIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, skipIntro]);

  // Sequence:
  // 1. forming-bang (0 - 1350ms): bottom dot pops FIRST -> vertical bar drops like a hammer -> impact spark
  // 2. show-harshal (1350 - 2550ms): crisp HARSHAL mask/rise reveal
  // 3. morphing-portfolio (2550 - 3550ms): smooth morph HARSHAL -> PORTFOLIO
  // 4. settled (3550ms+): split-slide PORT / FOLIO breathing room, tagline & portrait reveal
  useEffect(() => {
    if (stage === 'settled') return;

    const tImpact = window.setTimeout(() => setShowImpact(true), 880);
    const tHarshal = window.setTimeout(() => setStage('show-harshal'), 1350);
    const tMorph = window.setTimeout(() => {
      setStage('morphing-portfolio');
      let step = 0;
      const morphTimer = window.setInterval(() => {
        step += 1 / 2;
        if (step >= TARGET_WORD.length) {
          setMorphProgress(TARGET_WORD.length);
          window.clearInterval(morphTimer);
        } else {
          setMorphProgress(step);
        }
      }, 48);
      timersRef.current.push(morphTimer);
    }, 2550);
    const tSettle = window.setTimeout(() => {
      setMorphProgress(TARGET_WORD.length);
      setStage('settled');
    }, 3550);

    timersRef.current.push(tImpact, tHarshal, tMorph, tSettle);
    return () => clearIntroTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isSettled = stage === 'settled';
  const showWordmark = stage === 'show-harshal' || stage === 'morphing-portfolio' || isSettled;
  const wordmarkTop = isSettled ? (isMobile ? '66%' : '71%') : '50%';

  const morphRevealed = Math.floor(morphProgress);
  const displayWord =
    stage === 'show-harshal'
      ? SOURCE_WORD
      : isSettled || morphRevealed >= TARGET_WORD.length
        ? TARGET_WORD
        : TARGET_WORD.slice(0, morphRevealed) + SOURCE_WORD.slice(morphRevealed, TARGET_WORD.length);

  return (
    <section
      id="home"
      data-intro-stage={stage}
      className="relative min-h-[100svh] flex items-end justify-center overflow-hidden touch-pan-y bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]"
    >
      {/* Simple, Unaltered, Dominating Full-Homepage Portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: isSettled ? 1 : 0, scale: isSettled ? 1 : 1.03 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/assets/aistudio/harshal-portrait-v2.jpg"
          alt="Harshal Rokde — Cybersecurity, Cloud and Full-Stack Web Developer Portrait"
          className="w-full h-full object-cover object-[72%_18%] sm:object-[66%_14%] md:object-[62%_12%] select-none"
        />
        {/* Grounded elemental slate scrims for AA typography contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/20 to-[var(--bg-primary)]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)]/70 via-transparent to-[var(--bg-primary)]/35"
        />
      </motion.div>

      {/* Phase 1: Reversed `!` Loader — Bottom Dot Pops First, Bar Drops Like a Hammer */}
      <AnimatePresence>
        {stage === 'forming-bang' && (
          <motion.div
            key="intro-forming-bang"
            data-testid="intro-bang"
            initial={{ opacity: 1 }}
            animate={
              showImpact
                ? { x: [0, -3, 3, -1, 0], y: [0, 2, -1, 0] }
                : { x: 0, y: 0 }
            }
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center justify-center pointer-events-none"
          >
            {/* Hammer Bar Dropping Down Slowly onto the Dot */}
            <div className="h-16 sm:h-24 mb-3 flex items-end justify-center relative">
              <motion.div
                initial={{ y: -170, scaleY: 1.15, opacity: 0 }}
                animate={{
                  y: [-170, 4, -3, 0],
                  scaleY: [1.15, 0.92, 1.03, 1],
                  opacity: [0, 1, 1, 1],
                }}
                transition={{
                  duration: 0.72,
                  delay: 0.22,
                  times: [0, 0.76, 0.89, 1],
                  ease: [0.32, 0, 0.67, 0.2],
                }}
                className="w-3 sm:w-3.5 h-16 sm:h-24 rounded-sm bg-gradient-to-b from-[var(--chrome-from)] via-[var(--chrome-via)] to-[var(--accent)] origin-bottom"
              />

              {/* Subtle Mineral-Sage / Amber Impact Spark */}
              {showImpact && (
                <>
                  <motion.span
                    initial={{ scale: 0.3, opacity: 0.95 }}
                    animate={{ scale: 2.8, opacity: 0 }}
                    transition={{ duration: 0.42, ease: 'easeOut' }}
                    className="absolute -bottom-3 w-5 h-5 rounded-full border border-[var(--accent-amber)]"
                  />
                  <motion.span
                    initial={{ scale: 0.2, opacity: 0.85, x: 0, y: 0 }}
                    animate={{ scale: 1, opacity: 0, x: -24, y: -12 }}
                    transition={{ duration: 0.36, ease: 'easeOut' }}
                    className="absolute -bottom-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                  />
                  <motion.span
                    initial={{ scale: 0.2, opacity: 0.85, x: 0, y: 0 }}
                    animate={{ scale: 1, opacity: 0, x: 24, y: -10 }}
                    transition={{ duration: 0.36, ease: 'easeOut' }}
                    className="absolute -bottom-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-amber)]"
                  />
                </>
              )}
            </div>

            {/* Bottom Dot Appears FIRST */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 1] }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-b from-[var(--chrome-from)] to-[var(--accent)] shadow-[0_0_20px_rgba(94,139,126,0.45)]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 2, 3 & 4: HARSHAL -> Split-Slide PORTFOLIO + Quote + Role/Contact Bar */}
      {showWordmark && (
        <motion.div
          initial={{ top: '50%', y: '-50%' }}
          animate={{ top: wordmarkTop, y: '-50%' }}
          transition={{
            duration: getPrefersReducedMotion() ? 0 : 1.0,
            ease: [0.65, 0, 0.35, 1],
          }}
          className="absolute left-1/2 -translate-x-1/2 z-20 pointer-events-none select-none flex flex-col items-center w-[min(94vw,76rem)]"
        >
          <h1 className="flex items-baseline justify-center text-[clamp(3.2rem,13.5vw,13.5rem)] font-black tracking-tighter leading-none uppercase whitespace-nowrap drop-shadow-2xl">
            {stage === 'show-harshal' ? (
              SOURCE_WORD.split('').map((ch, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 24, scale: 0.86 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="chrome-text inline-block"
                >
                  {ch}
                </motion.span>
              ))
            ) : isSettled ? (
              <>
                <motion.span
                  initial={{ x: 0 }}
                  animate={{ x: isMobile ? -4 : -14 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="chrome-text inline-block"
                >
                  PORT
                </motion.span>
                <motion.span
                  initial={{ x: 0 }}
                  animate={{ x: isMobile ? 4 : 14 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="chrome-text inline-block"
                >
                  FOLIO
                </motion.span>
              </>
            ) : (
              <span className="chrome-text inline-block">{displayWord}</span>
            )}
          </h1>

          {/* Minimal Refined Tagline / Quote directly beneath PORTFOLIO */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: isSettled ? 1 : 0, y: isSettled ? 0 : 12 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 sm:mt-3 text-[11px] sm:text-xs md:text-sm font-mono italic tracking-[0.22em] uppercase text-[var(--text-muted)] text-center"
          >
            &ldquo;Precision. Speed. Security-first.&rdquo;
          </motion.p>

          {/* Subtitle & Controls cleanly aligned underneath quote */}
          <div className="w-full max-w-[92vw] md:max-w-[min(92vw,72rem)] mt-3 md:mt-4 pb-4 md:pb-0 flex flex-col md:flex-row items-center md:justify-between gap-3 md:gap-6 pointer-events-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isSettled ? 1 : 0, y: isSettled ? 0 : 20 }}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0 max-w-full text-center md:text-left text-[var(--text-primary)] text-sm sm:text-base md:text-lg lg:text-xl leading-snug bg-[var(--bg-elevated)]/75 backdrop-blur-sm border border-[var(--border-subtle)] px-4 py-1.5 rounded-full shadow-sm z-10 inline-flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
              <span className="font-bold">{profile.name}</span>
              <span className="font-light italic text-[var(--text-muted)]">
                · {profile.roles[roleIndex] || 'Cybersecurity & SOC / WAPT Intern'}
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isSettled ? 1 : 0, y: isSettled ? 0 : 20 }}
              transition={{ duration: 0.8, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="shrink-0 flex items-center justify-center gap-2 md:gap-3 z-10"
            >
              <button
                type="button"
                onClick={() => downloadVCard(config)}
                title="Download vCard (.vcf)"
                aria-label="Download Harshal Rokde vCard"
                className="w-9 h-9 md:w-11 md:h-11 rounded-full border border-[var(--border-hairline)] flex items-center justify-center backdrop-blur-md bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--accent)] transition-all duration-300 cursor-pointer text-[var(--text-secondary)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <ContactRound className="w-4 h-4" />
              </button>

              <a
                href="#contact"
                aria-label="Jump to contact section"
                className="group w-9 h-9 md:w-11 md:h-11 rounded-full border border-[var(--border-hairline)] flex items-center justify-center backdrop-blur-md bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--accent)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-transform duration-300 group-hover:rotate-45" />
              </a>

              <a
                href="#contact"
                className="px-4 py-1.5 md:px-6 md:py-2.5 rounded-full border border-[var(--accent)]/60 flex items-center justify-center backdrop-blur-md bg-[var(--accent)]/15 hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] text-[var(--text-primary)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span className="text-xs md:text-sm font-medium tracking-wider uppercase">
                  Contact
                </span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Skip Intro Button */}
      {!isSettled && (
        <button
          type="button"
          data-testid="skip-intro"
          onClick={skipIntro}
          aria-label="Skip opening animation"
          className="fixed bottom-6 right-4 sm:right-8 z-[60] px-4 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] backdrop-blur-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] text-[11px] font-mono uppercase tracking-widest transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Skip Intro
        </button>
      )}
    </section>
  );
};
