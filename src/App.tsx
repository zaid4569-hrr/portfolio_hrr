import React from 'react';
import { RibbonGlow } from './components/ui/RibbonGlow';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { CollaborationPaths } from './components/sections/CollaborationPaths';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Experience } from './components/sections/Experience';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Education } from './components/sections/Education';
import { Credentials } from './components/sections/Credentials';
import { Connect } from './components/sections/Connect';
import { Footer } from './components/layout/Footer';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#07090F] text-[#F8FAFC] font-sans selection:bg-cyan-500/30">
      <ScrollProgress />
      <RibbonGlow />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <CollaborationPaths />
          <About />
          <Services />
          <Experience />
          <Skills />
          <Projects />
          <Education />
          <Credentials />
          <Connect />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
