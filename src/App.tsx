import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Credentials } from './components/sections/Credentials';
import { HelloWorldGame } from './components/sections/HelloWorldGame';
import { Connect } from './components/sections/Connect';
import { Footer } from './components/layout/Footer';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Credentials />
        <HelloWorldGame />
        <Connect />
      </main>
      <Footer />
    </div>
  );
};

export default App;
