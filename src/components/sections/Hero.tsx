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
  const [bangBarVisible, setBangBarVisible] = useState<boolean>(false);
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
  // 1. forming-bang (0 - 950ms): ball enters, chrome stem rises to form `!`
  // 2. show-harshal (950 - 2200ms): crisp HARSHAL reveal
  // 3. morphing-portfolio (2200 - 3250ms): smooth character-by-character morph HARSHAL -> PORTFOLIO
  // 4. settled (3250ms+): PORTFOLIO drops down, real portrait dominates the homepage
  useEffect(() => {
    if (stage === 'settled') return;

    const tBar = window.setTimeout(() => setBangBarVisible(true), 420);
    const tHarshal = window.setTimeout(() => setStage('show-harshal'), 950);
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
    }, 2200);
    const tSettle = window.setTimeout(() => {
      setMorphProgress(TARGET_WORD.length);
      setStage('settled');
    }, 3250);

    timersRef.current.push(tBar, tHarshal, tMorph, tSettle);
    return () => clearIntroTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isSettled = stage === 'settled';
  const showWordmark = stage === 'show-harshal' || stage === 'morphing-portfolio' || isSettled;
  const wordmarkTop = isSettled ? (isMobile ? '68%' : '74%') : '50%';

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
      {/* Simple, Unaltered, Dominating Full-Homepage Portrait (mosaic disabled) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: isSettled ? 1 : 0, scale: isSettled ? 1 : 1.04 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/assets/aistudio/harshal-portrait-v2.jpg"
          alt="Harshal Rokde — Portrait"
          className="w-full h-full object-cover object-[72%_18%] sm:object-[66%_14%] md:object-[62%_12%] select-none"
        />
        {/* Clean subtle edge scrim so typography remains crisp without hiding your face */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/20 to-[var(--bg-primary)]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)]/70 via-transparent to-[var(--bg-primary)]/35"
        />
      </motion.div>

      {/* Phase 1: Center Ball -> Vertical Chrome Stem forming `!` */}
      <AnimatePresence>
        {stage === 'forming-bang' && (
          <motion.div
            key="intro-forming-bang"
            data-testid="intro-bang"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.22 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center justify-center pointer-events-none"
          >
            <div className="h-16 sm:h-24 mb-3 flex items-end justify-center">
              {bangBarVisible && (
                <motion.div
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="w-3 sm:w-3.5 h-16 sm:h-24 rounded-sm bg-gradient-to-b from-[var(--chrome-from)] via-[var(--chrome-via)] to-[var(--chrome-to)] origin-bottom"
                />
              )}
            </div>
            <motion.div
              initial={{ y: -120, scale: 0.65, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-b from-[var(--chrome-from)] to-[var(--chrome-via)] shadow-[0_0_24px_rgba(255,255,255,0.4)]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 2, 3 & 4: HARSHAL -> Smooth Morph to PORTFOLIO + Controls */}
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
                  initial={{ opacity: 0, y: 24, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="chrome-text inline-block"
                >
                  {ch}
                </motion.span>
              ))
            ) : (
              <span className="chrome-text inline-block">{displayWord}</span>
            )}
          </h1>

          {/* Subtitle & Controls cleanly aligned underneath PORTFOLIO */}
          <div className="w-full max-w-[92vw] md:max-w-[min(92vw,72rem)] mt-3 md:mt-4 pb-4 md:pb-0 flex flex-col md:flex-row items-center md:justify-between gap-3 md:gap-6 pointer-events-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isSettled ? 1 : 0, y: isSettled ? 0 : 20 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0 max-w-full text-center md:text-left text-[var(--text-primary)] text-sm sm:text-base md:text-lg lg:text-2xl leading-snug bg-[var(--bg-primary)]/65 backdrop-blur-sm border border-[var(--border-subtle)]/70 px-3.5 py-1 rounded-full shadow-sm z-10"
            >
              <span className="font-bold">{profile.name}</span>{' '}
              <span className="font-light italic text-[var(--text-secondary)]">
                · {profile.roles[roleIndex] || 'Cybersecurity & Cloud'}
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isSettled ? 1 : 0, y: isSettled ? 0 : 20 }}
              transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="shrink-0 flex items-center justify-center gap-2 md:gap-3 z-10"
            >
              <button
                type="button"
                onClick={() => downloadVCard(config)}
                title="Download vCard (.vcf)"
                aria-label="Download Harshal Rokde vCard"
                className="w-9 h-9 md:w-11 md:h-11 rounded-full border border-[var(--border-hairline)] flex items-center justify-center backdrop-blur-md bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--border-strong)] transition-all duration-300 cursor-pointer text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <ContactRound className="w-4 h-4" />
              </button>

              <a
                href="#contact"
                aria-label="Jump to contact section"
                className="group w-9 h-9 md:w-11 md:h-11 rounded-full border border-[var(--border-hairline)] flex items-center justify-center backdrop-blur-md bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--border-strong)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-transform duration-300 group-hover:rotate-45" />
              </a>

              <a
                href="#contact"
                className="px-4 py-1.5 md:px-6 md:py-2.5 rounded-full border border-[var(--border-hairline)] flex items-center justify-center backdrop-blur-md bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--border-strong)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs md:text-base italic font-light tracking-wider">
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
          className="fixed bottom-6 right-4 sm:right-8 z-[60] px-4 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] backdrop-blur-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] text-[11px] font-mono uppercase tracking-widest transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Skip Intro
        </button>
      )}
    </section>
  );
};
