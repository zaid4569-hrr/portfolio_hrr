import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const TunnelIntro = lazy(() => import('../three/TunnelIntro'));

interface PreloaderProps {
  onDone: () => void;
}

const WORD_FROM = 'HARSHAL';
const WORD_TO = 'PORTFOLIO';
const SLOT_COUNT = WORD_TO.length;

const MIN_DURATION = 2800;
const EXIT_MS = 800;

const NAME_IN_MS = 640;
const SLOT_DELAY = 42;
const SCRAMBLE_MS = 300;
const RESOLVE_STEP = 12;
const MORPH_END_MS =
  NAME_IN_MS + (SLOT_COUNT - 1) * SLOT_DELAY + SCRAMBLE_MS + (SLOT_COUNT - 1) * RESOLVE_STEP + 90;

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#%&';
const LETTER_EASE = [0.16, 1, 0.3, 1] as const;

type Stage = 'name' | 'morph' | 'final';

interface Slot {
  ch: string;
  v: number;
  done?: boolean;
}

const STAGE_COPY: Record<Stage, { index: string; label: string }> = {
  name: { index: '01', label: 'IDENTITY' },
  morph: { index: '02', label: 'TRANSFORM' },
  final: { index: '03', label: 'PORTFOLIO' },
};

const makeInitialSlots = (): Slot[] =>
  Array.from({ length: SLOT_COUNT }, (_, i) => ({
    ch: WORD_FROM[i] ?? '',
    v: 0,
    done: false,
  }));

const TunnelFallback: React.FC = () => (
  <div
    aria-hidden="true"
    className="absolute inset-0"
    style={{
      background:
        'radial-gradient(ellipse 32% 30% at 50% 50%, rgba(255, 190, 120, 0.5), rgba(230, 115, 71, 0.22) 34%, transparent 66%), radial-gradient(ellipse 90% 80% at 50% 50%, #141810 0%, #080a07 74%)',
    }}
  />
);

const LetterSlot: React.FC<{
  slot: Slot;
  index: number;
  entered: boolean;
  highlight: boolean;
}> = ({ slot, index, entered, highlight }) => {
  const delay = entered ? 0 : 0.08 + index * 0.045;
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-[1.08em] w-[0.64em] items-center justify-center"
      style={{ perspective: '900px' }}
    >
      {slot.ch ? (
        <motion.span
          // While scrambling, keep one stable key so random glyph swaps stay
          // on-screen; once resolved, key off the letter so it flips into place.
          key={slot.done ? `done-${slot.v}-${slot.ch}` : `live-${index}`}
          initial={{ rotateX: -92, y: '0.22em', opacity: 0 }}
          animate={{ rotateX: 0, y: '0em', opacity: 1 }}
          transition={{ duration: slot.done ? 0.5 : 0.36, delay, ease: LETTER_EASE }}
          style={{ transformOrigin: '50% 55%' }}
          className={`inline-block bg-clip-text text-transparent will-change-transform ${
            highlight
              ? 'bg-gradient-to-b from-[#fff8ec] via-[#f0e2c8] to-[#8ec0a8] drop-shadow-[0_0_32px_rgba(230,115,71,0.38)]'
              : 'bg-gradient-to-b from-[#fff8ec] via-[#ebdfca] to-[#95c2ac] drop-shadow-[0_4px_22px_rgba(0,0,0,0.65)]'
          }`}
        >
          {slot.ch}
        </motion.span>
      ) : null}
    </span>
  );
};

/**
 * Opening sequence 2026: a WebGL dive through a neon data tunnel while the
 * name "HARSHAL" scrambles, flips and transforms into "PORTFOLIO". Progress is
 * asset-driven; skipping (button / Esc / Enter) triggers the same exit surge.
 */
export const Preloader: React.FC<PreloaderProps> = ({ onDone }) => {
  const [exiting, setExiting] = useState(false);
  const [stage, setStage] = useState<Stage>('name');
  const [slots, setSlots] = useState<Slot[]>(makeInitialSlots);
  const [entered, setEntered] = useState(false);

  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const startedAtRef = useRef(0);
  const assetsReadyRef = useRef(false);
  const exitingRef = useRef(false);
  const rafRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const morphIntervalRef = useRef(0);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const startExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    document.documentElement.dataset.introStage = 'revealing';
    window.dispatchEvent(new CustomEvent('harshal:intro-stage', { detail: 'revealing' }));
    const id = window.setTimeout(() => onDoneRef.current(), EXIT_MS);
    timersRef.current.push(id);
  }, []);

  // Preload portrait + fonts + warm the WebGL chunks while the tunnel opens
  useEffect(() => {
    let cancelled = false;

    const img = new Image();
    const imgPromise = new Promise<void>((resolve) => {
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = '/assets/aistudio/harshal-portrait-v2.jpg';
    });
    const fontsPromise = Promise.resolve(document.fonts?.ready).catch(() => undefined);
    const tunnelPromise = import('../three/TunnelIntro').catch(() => undefined);
    const heroPromise = import('../three/HeroPortrait').catch(() => undefined);
    const safety = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 3200);
    });

    Promise.all([imgPromise, fontsPromise, tunnelPromise, heroPromise, safety]).then(() => {
      if (!cancelled) assetsReadyRef.current = true;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Choreography: name in → slot-by-slot scramble → PORTFOLIO lock-in
  useEffect(() => {
    const timers: number[] = [];
    const targets = WORD_TO.split('');

    timers.push(window.setTimeout(() => setEntered(true), 600));
    timers.push(window.setTimeout(() => setStage('morph'), NAME_IN_MS));
    timers.push(
      window.setTimeout(() => {
        window.clearInterval(morphIntervalRef.current);
        setSlots((prev) =>
          prev.map((slot, i) => ({
            ch: targets[i],
            v: slot.ch === targets[i] && slot.done ? slot.v : slot.v + 1,
            done: true,
          })),
        );
        setStage('final');
      }, MORPH_END_MS),
    );

    timers.push(
      window.setTimeout(() => {
        const start = performance.now();
        const maxT = (SLOT_COUNT - 1) * SLOT_DELAY + SCRAMBLE_MS + (SLOT_COUNT - 1) * RESOLVE_STEP;
        morphIntervalRef.current = window.setInterval(() => {
          const t = performance.now() - start;
          if (t > maxT + 60) {
            window.clearInterval(morphIntervalRef.current);
            return;
          }
          setSlots((prev) => {
            let changed = false;
            const next = prev.map((slot, i) => {
              const slotStart = i * SLOT_DELAY;
              const resolveAt = slotStart + SCRAMBLE_MS + i * RESOLVE_STEP;
              if (t < slotStart) return slot;
              if (t >= resolveAt) {
                if (slot.ch === targets[i] && slot.done) return slot;
                changed = true;
                return { ch: targets[i], v: slot.v + 1, done: true };
              }
              changed = true;
              return {
                ch: CHARSET[Math.floor(Math.random() * CHARSET.length)],
                v: slot.v + 1,
                done: false,
              };
            });
            return changed ? next : prev;
          });
        }, 68);
      }, NAME_IN_MS),
    );

    timersRef.current = timers;
    return () => {
      for (const id of timers) window.clearTimeout(id);
      window.clearInterval(morphIntervalRef.current);
    };
  }, []);

  // Dive progress gauge
  useEffect(() => {
    startedAtRef.current = performance.now();
    document.documentElement.dataset.introStage = 'loading';
    window.dispatchEvent(new CustomEvent('harshal:intro-stage', { detail: 'loading' }));

    let lastPct = -1;
    let lastLabel = '';

    const tick = (now: number) => {
      const elapsed = now - startedAtRef.current;
      const timed = Math.min(elapsed / MIN_DURATION, 1);
      const eased = 1 - Math.pow(1 - timed, 2.1);
      const p = assetsReadyRef.current ? eased : Math.min(eased * 0.86, 0.86);
      const pct = Math.round(p * 100);

      if (pct !== lastPct) {
        lastPct = pct;
        if (counterRef.current) counterRef.current.textContent = String(pct).padStart(3, '0');
        if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      }

      const label =
        p < 0.28
          ? 'INITIALIZING DIVE'
          : p < 0.6
            ? 'TRAVERSING THE TUNNEL'
            : p < 0.94
              ? 'ALIGNING THE PORTAL'
              : 'ENTERING PORTFOLIO';
      if (label !== lastLabel) {
        lastLabel = label;
        if (labelRef.current) labelRef.current.textContent = label;
      }

      if (timed >= 1 && assetsReadyRef.current) {
        if (labelRef.current) labelRef.current.textContent = 'PORTAL OPEN';
        startExit();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      for (const id of timersRef.current) window.clearTimeout(id);
      timersRef.current = [];
      window.clearInterval(morphIntervalRef.current);
    };
  }, [startExit]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault();
        startExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [startExit]);

  const stageCopy = STAGE_COPY[stage];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Harshal Rokde — Portfolio opening sequence"
      data-testid="intro-loader"
      data-exiting={exiting ? 'true' : 'false'}
      data-stage={stage}
      initial={false}
      animate={exiting ? { opacity: 0, scale: 1.14 } : { opacity: 1, scale: 1 }}
      transition={{ duration: EXIT_MS / 1000, ease: [0.62, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] select-none overflow-hidden bg-[#080a07] text-[#ede8dc] will-change-transform"
    >
      {/* WebGL tunnel backdrop */}
      <div className="absolute inset-0">
        <Suspense fallback={<TunnelFallback />}>
          <TunnelIntro exiting={exiting} duration={MIN_DURATION} exitMs={EXIT_MS} />
        </Suspense>
      </div>

      {/* Atmosphere: vignette + edge fades so the UI stays legible over the 3D */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 74% at 50% 48%, transparent 24%, rgba(8,10,7,0.72) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 32% at 50% 47%, rgba(8,10,7,0.76) 0%, rgba(8,10,7,0.5) 46%, rgba(8,10,7,0) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#080a07] via-[#080a07]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#080a07] via-[#080a07]/80 to-transparent"
      />

      {/* Portal flash on exit */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: exiting ? 0.92 : 0 }}
        transition={{ duration: exiting ? 0.3 : 0.2, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,241,222,0.96)_0%,rgba(255,170,96,0.8)_24%,rgba(230,105,50,0)_62%)] mix-blend-screen"
      />

      {/* Top meta bar */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 px-5 pt-5 font-mono text-[10px] uppercase tracking-[0.3em] text-[#cfc7b6] md:px-12 md:pt-8">
        <span className="inline-flex items-center gap-2.5">
          <span className="h-2 w-2 bg-[#82b49c]" aria-hidden="true" />
          <span>HR — Portfolio / 2026</span>
        </span>
        <span className="hidden sm:inline">Nagpur, IN · 21.14°N 79.08°E</span>
      </div>

      {/* Center stage */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-28 pt-24 text-center md:pb-32">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.32em] text-[#e6dfd0] md:text-[11px]">
          <span className="text-[#ff9a6c]">{stageCopy.index}</span>
          <span className="h-px w-6 bg-white/25" aria-hidden="true" />
          <span className="relative block h-4 w-40 overflow-hidden text-left">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={stage}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="absolute left-0 top-0 whitespace-nowrap"
              >
                {stageCopy.label}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>

        <motion.h1
          aria-label="Harshal Rokde — Portfolio"
          className="relative mt-5 md:mt-7"
          style={{ perspective: '1200px' }}
          initial={false}
          animate={stage === 'final' ? { scale: [1, 1.045, 1] } : { scale: 1 }}
          transition={{ duration: 0.65, ease: LETTER_EASE }}
        >
          <span
            className="flex items-center justify-center font-display text-[clamp(3.4rem,15vw,10.4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {slots.map((slot, idx) => (
              <LetterSlot
                key={idx}
                slot={slot}
                index={idx}
                entered={entered}
                highlight={stage === 'final'}
              />
            ))}
          </span>

          <motion.span
            aria-hidden="true"
            initial={{ width: '0%', opacity: 0 }}
            animate={
              stage === 'final'
                ? { width: '86%', opacity: 0.9 }
                : { width: '0%', opacity: 0 }
            }
            transition={{ duration: 0.7, ease: LETTER_EASE }}
            className="absolute -bottom-3 left-1/2 h-px -translate-x-1/2 bg-gradient-to-r from-transparent via-[#e67347] to-transparent"
          />
        </motion.h1>

        <div className="mt-7 flex h-5 items-center justify-center md:mt-9">
          <AnimatePresence mode="wait" initial={false}>
            {stage === 'final' ? (
              <motion.p
                key="final"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: LETTER_EASE }}
                className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.24em] text-[#e8bd84] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-[10px] md:text-xs md:tracking-[0.3em]"
              >
                Dive in — future-proof by design
              </motion.p>
            ) : (
              <motion.p
                key="pre"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: LETTER_EASE }}
                className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.24em] text-[#d6cfbf] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-[10px] md:text-xs md:tracking-[0.3em]"
              >
                Security · Cloud · Interface
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom HUD: dive gauge + skip */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-5 md:px-12 md:pb-8">
        <div className="mx-auto w-full max-w-[1560px]">
          <div className="mb-3 flex items-end justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.28em] text-[#cfc7b6] md:text-[10px]">
            <span className="inline-flex items-center gap-2.5">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="animate-halo absolute inline-flex h-full w-full rounded-full bg-[#e67347]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e67347]" />
              </span>
              <span ref={labelRef}>INITIALIZING DIVE</span>
            </span>
            <span className="hidden sm:inline">Tunnel depth — accelerating</span>
          </div>

          <div className="relative mb-5 h-px w-full overflow-hidden bg-white/12" aria-hidden="true">
            <div
              ref={barRef}
              className="absolute inset-0 origin-left bg-gradient-to-r from-[#e67347] via-[#d8a96b] to-[#82b49c]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          <div className="flex items-end justify-between gap-6">
            <button
              type="button"
              data-testid="skip-intro"
              onClick={startExit}
              className="group inline-flex cursor-pointer items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[#ede8dc] transition-colors hover:text-[#e67347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e67347] focus-visible:ring-offset-4 focus-visible:ring-offset-[#080a07]"
            >
              <span
                aria-hidden="true"
                className="grid h-5 w-5 place-items-center rounded-full border border-white/25 text-[11px] leading-none transition-colors group-hover:border-[#e67347]"
              >
                ×
              </span>
              <span>Skip intro</span>
              <span className="hidden text-[#878173] sm:inline">/ esc</span>
            </button>

            <div className="flex items-baseline gap-2 font-mono tabular-nums">
              <span
                ref={counterRef}
                className="text-3xl font-semibold tracking-tight text-[#f1ece0] md:text-5xl"
              >
                000
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#878173] md:text-xs">
                %
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
