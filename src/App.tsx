import React, { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Preloader } from './components/ui/Preloader';
import { SectionAngle } from './components/ui/SectionAngle';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { StackSection } from './components/sections/StackSection';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Credentials } from './components/sections/Credentials';
import { Connect } from './components/sections/Connect';
import { usePrefersReducedMotion } from './utils/usePrefersReducedMotion';

const HelloWorldGame = lazy(() =>
  import('./components/sections/HelloWorldGame').then((m) => ({
    default: m.HelloWorldGame,
  })),
);

export const App: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const [introDone, setIntroDone] = useState(false);

  const showIntro = !introDone && !reduced;
  const heroReady = introDone || reduced;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  // Broadcast the intro stage to the Navbar + document root
  useEffect(() => {
    const stage = heroReady ? 'settled' : 'loading';
    document.documentElement.dataset.introStage = stage;
    window.dispatchEvent(new CustomEvent('harshal:intro-stage', { detail: stage }));
  }, [heroReady]);

  return (
    <MotionConfig reducedMotion="user">
      {showIntro && <Preloader onDone={() => setIntroDone(true)} />}

      <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-page)] font-sans text-[var(--text-primary)]">
        {/* Scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-amber)] to-[var(--signal)]"
        />

        {/* Film grain */}
        <div className="grain-overlay" aria-hidden="true" />

        <Navbar />

        <main>
          <Hero introDone={heroReady} />

          {/* Floating section "windows" that swing in from their own 3D angles */}
          <div className="relative z-10 flex flex-col gap-3 px-2.5 pt-3 sm:px-4 md:gap-5 md:px-5 md:pt-5">
            <SectionAngle
              from={{ rx: 24, ry: -10, rz: -0.7, y: 86, scale: 0.925 }}
              to={{ rx: 5, ry: 5, y: 44 }}
            >
              <About />
            </SectionAngle>

            <SectionAngle
              from={{ rx: 15, ry: 13, rz: 0.5, y: 70, scale: 0.94 }}
              to={{ rx: 4, ry: -5, y: 40 }}
            >
              <StackSection />
            </SectionAngle>

            <SectionAngle
              from={{ rx: 12, ry: -15, rz: -0.5, y: 76, scale: 0.935 }}
              to={{ rx: 5, ry: 5, y: 44 }}
            >
              <Services />
            </SectionAngle>

            <SectionAngle
              from={{ rx: 22, ry: 10, rz: 0.6, y: 86, scale: 0.93 }}
              to={{ rx: 5, ry: -4, y: 46 }}
            >
              <Projects />
            </SectionAngle>

            <SectionAngle
              from={{ rx: 14, ry: -13, rz: -0.5, y: 76, scale: 0.94 }}
              to={{ rx: 4, ry: 4, y: 40 }}
            >
              <Credentials />
            </SectionAngle>

            <SectionAngle
              from={{ rx: 22, ry: 9, rz: 0.6, y: 76, scale: 0.93 }}
              to={{ rx: 5, ry: -4, y: 40 }}
            >
              <Suspense
                fallback={
                  <section
                    id="play"
                    className="flex min-h-[320px] items-center justify-center bg-[var(--bg-primary)] font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]"
                  >
                    Loading interactive game...
                  </section>
                }
              >
                <HelloWorldGame />
              </Suspense>
            </SectionAngle>

            <SectionAngle
              from={{ rx: 17, ry: -11, rz: -0.5, y: 76, scale: 0.94 }}
              to={{ rx: 4, ry: 4, y: 40 }}
            >
              <Connect />
            </SectionAngle>
          </div>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
