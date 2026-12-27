import React, { Suspense, lazy, useRef } from 'react';
import { useScroll } from 'framer-motion';
import { useSiteConfig } from '../../context/SiteContext';
import { usePrefersReducedMotion } from '../../utils/usePrefersReducedMotion';
import { SKILL_TILES, TECH_LOGOS } from '../three/techLogos';
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from '@/components/ui/scroll-based-velocity';

const TechStackScene = lazy(() => import('../three/TechStackScene'));

const StackFallback: React.FC = () => (
  <div className="flex h-full w-full flex-wrap items-center justify-center gap-2.5 px-6">
    {[...TECH_LOGOS, ...SKILL_TILES].map((logo) => (
      <span
        key={logo.id}
        className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
      >
        {logo.name}
      </span>
    ))}
  </div>
);

export const StackSection: React.FC = () => {
  const { config } = useSiteConfig();
  const reduced = usePrefersReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start end', 'end start'],
  });

  const allSkills = config.skills.flatMap((category) => category.items);

  return (
    <section
      id="stack"
      className="relative scroll-mt-24 overflow-hidden bg-[var(--bg-primary)] pb-14 pt-20 md:pb-16 md:pt-28"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
          <div className="max-w-3xl">
            <span className="eyebrow">02 — The Stack / Live WebGL</span>
            <h2 className="mt-5 text-[clamp(2.7rem,7vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.05em]">
              <span className="chrome-text block">Tools I bend</span>
              <span className="block">
                <span className="font-editorial-serif normal-case tracking-[-0.02em] text-[var(--text-secondary)]">
                  to my will
                </span>
                <span className="text-[var(--signal)]">.</span>
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="text-sm font-light leading-relaxed text-[var(--text-muted)] md:text-base">
              Sixteen tools on the outer orbit, twenty-one capabilities on the inner ring —
              offence, defence, cloud, code and interface. Scroll to spin the carousel, then
              flick through the full index as you go.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                Scroll to orbit
              </span>
              <span className="hidden items-center gap-2 sm:inline-flex">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-amber)]"
                  aria-hidden="true"
                />
                Move cursor to tilt
              </span>
            </div>
          </div>
        </div>
      </div>

      <div ref={sceneRef} className="relative mt-8 md:mt-10">
        {/* Orbit backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute inset-x-0 top-1/2 h-px"
            style={{
              background:
                'linear-gradient(to right, transparent, var(--border-hairline) 22%, var(--border-hairline) 78%, transparent)',
            }}
          />
          <div className="absolute left-1/2 top-1/2 aspect-square h-[82%] max-h-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--border-hairline)] opacity-50" />
          <div className="absolute left-1/2 top-1/2 aspect-square h-[48%] max-h-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-subtle)]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 52% at 50% 52%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%)',
            }}
          />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] opacity-70" />
        </div>

        <div className="relative h-[58vh] min-h-[400px] w-full md:h-[66vh] md:min-h-[480px] md:max-h-[700px]">
          <Suspense fallback={<StackFallback />}>
            <TechStackScene progress={scrollYProgress} still={reduced} />
          </Suspense>
        </div>

        <div className="relative mx-auto mt-4 flex w-full max-w-[1560px] items-center justify-between gap-4 px-5 font-mono text-[9px] uppercase tracking-[0.26em] text-[var(--text-subtle)] sm:px-8 md:text-[10px] lg:px-12">
          <span className="inline-flex items-center gap-2">
            <span className="text-[var(--accent)]" aria-hidden="true">
              ✦
            </span>
            {TECH_LOGOS.length} tools · {SKILL_TILES.length} skills · 05 domains
          </span>
          <span className="hidden md:inline">Fig. 02 — Orbital toolkit</span>
          <span>Scroll driven</span>
        </div>
      </div>

      {/* Scroll-velocity skill index — kept honest in the DOM for SEO */}
      <div className="relative mx-auto mt-10 w-full max-w-[1560px] px-5 sm:px-8 md:mt-14 lg:px-12">
        <div className="mb-4 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.28em] text-[var(--text-subtle)] md:text-[10px]">
          <span className="inline-flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]" aria-hidden="true" />
            Skill index
          </span>
          <span className="hidden sm:inline">Scroll velocity × {allSkills.length} entries</span>
        </div>

        <div className="relative overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-page)]/60">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                'linear-gradient(to right, var(--bg-page) 0%, transparent 7%, transparent 93%, var(--bg-page) 100%)',
            }}
          />
          <div className="relative py-5 md:py-8">
            <ScrollVelocityContainer className="[--sep-gap:1.25rem] md:[--sep-gap:2rem]">
              <ScrollVelocityRow
                baseVelocity={2.4}
                direction={-1}
                scrollReactivity={!reduced}
                className="[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
              >
                {allSkills.map((skill, idx) => (
                  <span
                    key={`row-a-${skill}`}
                    className="inline-flex shrink-0 items-center font-black uppercase tracking-[-0.035em] text-[clamp(1.35rem,2.9vw,2.6rem)] leading-none"
                  >
                    <span
                      className={
                        idx % 3 === 0
                          ? 'chrome-text'
                          : idx % 3 === 1
                            ? 'text-[var(--text-primary)]'
                            : 'text-[var(--text-secondary)]'
                      }
                    >
                      {skill}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mx-[var(--sep-gap)] font-editorial-serif text-[0.8em] not-italic text-[var(--signal)]"
                    >
                      ✦
                    </span>
                  </span>
                ))}
              </ScrollVelocityRow>

              <ScrollVelocityRow
                baseVelocity={2.9}
                direction={1}
                scrollReactivity={!reduced}
                className="mt-2.5 md:mt-4 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
              >
                {allSkills.map((skill, idx) => (
                  <span
                    key={`row-b-${skill}`}
                    className="inline-flex shrink-0 items-baseline gap-[var(--sep-gap)] font-editorial-serif text-[clamp(1.45rem,3.1vw,2.8rem)] leading-none text-[var(--text-secondary)]"
                  >
                    <span className={idx % 2 === 0 ? 'normal-case' : 'text-[var(--accent)]'}>
                      {skill}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 shrink-0 translate-y-[-0.12em] rounded-full bg-[var(--accent-amber)] opacity-70"
                    />
                  </span>
                ))}
              </ScrollVelocityRow>
            </ScrollVelocityContainer>
          </div>
        </div>
      </div>

      <ul className="sr-only">
        {allSkills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};

export default StackSection;
