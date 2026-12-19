import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Mail, MapPin } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { TerminalPalette } from '../ui/TerminalPalette';

const NAV_LINKS = [
  { id: 'about', name: 'About', href: '#about' },
  { id: 'services', name: 'Role Tracks', href: '#services' },
  { id: 'experience', name: 'Experience', href: '#experience' },
  { id: 'skills', name: 'Skills', href: '#skills' },
  { id: 'projects', name: 'Portfolio', href: '#projects' },
  { id: 'credentials', name: 'Certificates', href: '#credentials' },
  { id: 'connect', name: 'Contact', href: '#connect' }
];

export const Navbar: React.FC = () => {
  const { config } = useSiteConfig();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40">
        {/* Top EITS Utility Strip */}
        {!scrolled && (
          <div className="hidden md:block bg-[#0B0F19]/95 border-b border-slate-800/80 text-slate-400 text-[11px] font-mono py-1.5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
              <div className="flex items-center gap-5">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-cyan-400" />
                  {config.profile.location}
                </span>
                <a
                  href={`mailto:${config.profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Mail className="w-3 h-3 text-cyan-400" />
                  {config.profile.email}
                </a>
              </div>
              <span className="text-emerald-400">
                ● {config.profile.availability}
              </span>
            </div>
          </div>
        )}

        {/* Main Sticky Navbar */}
        <div
          className={`transition-all duration-300 ${
            scrolled
              ? 'bg-[#07090F]/90 backdrop-blur-xl border-b border-slate-800 py-3 shadow-2xl shadow-cyan-500/5'
              : 'bg-[#07090F]/60 backdrop-blur-md border-b border-slate-800/50 py-3.5'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {/* Parrot OS CLI Trigger + Brand */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setTerminalOpen(true)}
                  title="Open Parrot OS Terminal (Ctrl+K)"
                  className="px-2.5 py-1.5 rounded-lg bg-[#0B0F19] border border-cyan-500/40 hover:border-cyan-400 flex items-center gap-1.5 font-mono font-bold text-xs text-[#00FF66] transition-transform hover:scale-105"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>&gt;_</span>
                </button>

                <a href="#" className="group flex items-center">
                  <span className="font-display font-extrabold text-sm sm:text-base text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                    {config.profile.name}
                  </span>
                  <span className="hidden sm:inline-block text-[10px] font-mono text-cyan-400 ml-2 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                    SEC_DEV
                  </span>
                </a>
              </div>

              {/* Nav Links */}
              <nav className="hidden lg:flex items-center gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                        isActive
                          ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/35'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent'
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
              </nav>

              {/* CTA + Mobile Menu */}
              <div className="flex items-center gap-2">
                <a
                  href="#connect"
                  className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 rounded-lg shadow-lg shadow-cyan-500/15 transition-all"
                >
                  Talk to Harshal
                </a>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden p-2 rounded-lg text-slate-300 bg-[#0B0F19] border border-slate-800"
                  aria-label="Toggle Navigation Menu"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#07090F]/95 border-b border-slate-800 backdrop-blur-2xl overflow-hidden"
            >
              <div className="px-4 py-5 space-y-2 text-sm">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-3 py-2 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-cyan-500/20 text-cyan-300 font-semibold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTerminalOpen(true);
                  }}
                  className="w-full py-2.5 px-3 text-xs font-mono text-[#00FF66] bg-[#0B0F19] border border-emerald-500/30 rounded-lg flex items-center justify-center gap-2"
                >
                  <Terminal className="w-4 h-4" /> Open Parrot OS Terminal
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <TerminalPalette isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
};
