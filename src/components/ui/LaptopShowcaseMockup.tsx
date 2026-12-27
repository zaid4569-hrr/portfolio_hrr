import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { ProjectItem } from '../../types';

interface LaptopShowcaseMockupProps {
  project: ProjectItem;
  variant: 'angled' | 'straight';
  index: number;
}

export const LaptopShowcaseMockup: React.FC<LaptopShowcaseMockupProps> = ({
  project,
  variant,
  index
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const isAngled = variant === 'angled';

  return (
    <div
      ref={containerRef}
      data-testid={`project-laptop-${project.id}`}
      data-variant={variant}
      data-index={index}
      className="relative w-full overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 pb-6 pt-4 sm:px-6 sm:pb-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 52% at 50% 38%, color-mix(in srgb, var(--accent) 10%, transparent), transparent 70%)'
        }}
      />

      <div className="relative z-10 mb-4 flex items-center justify-between gap-3 px-1 font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          Fig. {String(index + 1).padStart(2, '0')} — {project.category}
        </span>
        <span className="hidden sm:inline">
          {isAngled ? '3/4 view' : 'front view'} · Live build
        </span>
      </div>

      <div
        className={`relative mx-auto w-full max-w-[560px] transition-transform duration-700 ease-out ${
          isAngled
            ? 'lg:[transform:perspective(1200px)_rotateY(7deg)_rotateX(2deg)] lg:group-hover:[transform:perspective(1200px)_rotateY(2deg)_rotateX(0deg)]'
            : 'lg:group-hover:scale-[1.015]'
        }`}
      >
        {/* Laptop Lid / Bezel */}
        <div className="relative rounded-t-xl border border-white/20 bg-[#0b0b0e] p-2 sm:p-3 shadow-[0_24px_55px_rgba(0,0,0,0.65)]">
          {/* Webcam / Notch */}
          <div className="flex items-center justify-center mb-1.5 sm:mb-2">
            {isAngled ? (
              <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
            ) : (
              <div className="h-2 w-12 rounded-full bg-black border border-white/15 flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-white/40" />
              </div>
            )}
          </div>

          {/* 16:10 Screen — real screenshot of the live build */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-[#060608] border border-white/10">
            {project.image ? (
              <>
                <motion.img
                  src={project.image}
                  alt={`${project.title} — live interface screenshot`}
                  loading="lazy"
                  decoding="async"
                  style={{ y: prefersReducedMotion ? 0 : parallaxY }}
                  className="absolute inset-0 h-[108%] w-full -top-[4%] object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.35)]"
                />
              </>
            ) : (
              <div className="relative z-10 flex h-full flex-col justify-between p-4 font-mono text-white">
                <span className="text-[10px] uppercase tracking-widest text-white/60">
                  {project.category}
                </span>
                <p className="text-lg font-bold tracking-tight">{project.title}</p>
              </div>
            )}
          </div>
        </div>

        {/* Laptop Base / Keyboard Deck */}
        {isAngled ? (
          <div className="relative mx-auto w-[98%] h-3.5 sm:h-4 rounded-b-xl bg-gradient-to-b from-[#303036] via-[#1c1c20] to-[#0d0d10] border-x border-b border-white/20 shadow-[0_14px_30px_rgba(0,0,0,0.6)] flex items-center justify-center">
            <span className="w-14 h-1 rounded-full bg-black/55 border border-white/10" />
          </div>
        ) : (
          <div className="relative -mx-[2%] w-[104%] h-3 sm:h-3.5 rounded-b-xl bg-gradient-to-b from-[#3f3f46] via-[#27272a] to-[#09090b] border-x border-b border-white/25 shadow-[0_16px_32px_rgba(0,0,0,0.65)] flex items-start justify-center">
            <span className="w-16 h-1 rounded-b-md bg-black/65 border-x border-b border-white/15" />
          </div>
        )}
      </div>
    </div>
  );
};
