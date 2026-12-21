import React, { Suspense, lazy } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Credentials } from './components/sections/Credentials';
import { Connect } from './components/sections/Connect';
import { Footer } from './components/layout/Footer';

const HelloWorldGame = lazy(() =>
  import('./components/sections/HelloWorldGame').then((m) => ({
    default: m.HelloWorldGame,
  }))
);

export const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans">
        {/* Elemental Top Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] z-[70] origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-hover)] to-[var(--accent-amber)] pointer-events-none"
        />

        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Projects />
          <Credentials />
          <Suspense
            fallback={
              <section
                id="play"
                className="min-h-[320px] flex items-center justify-center bg-[var(--bg-primary)] text-[var(--text-muted)] font-mono text-xs uppercase tracking-widest"
              >
                Loading interactive game...
              </section>
            }
          >
            <HelloWorldGame />
          </Suspense>
          <Connect />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
