import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Sun, Moon } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { useTheme } from '../../context/ThemeContext';
import { TerminalPalette } from '../ui/TerminalPalette';

const NAV_LINKS = [
  { id: 'about', name: 'About', href: '#about' },
  { id: 'services', name: 'Services', href: '#services' },
  { id: 'experience', name: 'Experience', href: '#experience' },
  { id: 'skills', name: 'Skills', href: '#skills' },
  { id: 'projects', name: 'Portfolio', href: '#projects' },
  { id: 'credentials', name: 'Certificates', href: '#credentials' },
  { id: 'connect', name: 'Contact', href: '#connect' }
];

export const Navbar: React.FC = () => {
  const { config } = useSiteConfig();
  const { theme, toggleTheme } = useTheme();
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
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 dark:bg-[#090D16]/85 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Clickable Parrot OS Terminal Trigger + Brand */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setTerminalOpen(true)}
                title="Open Parrot OS Terminal (Ctrl+K)"
                className="px-2.5 py-1.5 rounded-xl bg-slate-900 dark:bg-[#0F172A] border border-slate-700 dark:border-emerald-500/40 hover:border-emerald-400 flex items-center gap-1.5 font-mono font-bold text-xs text-[#00FF66] transition-transform hover:scale-105"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>&gt;_</span>
              </button>

              <a href="#" className="group flex items-center">
                <span className="font-display font-bold text-sm text-slate-900 dark:text-white tracking-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {config.profile.name}
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono text-slate-500 dark:text-slate-400 ml-2 px-2 py-0.5 rounded-full bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                  SEC_DEV
                </span>
              </a>
            </div>

            {/* Floating Pill Navbar */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/90 dark:bg-[#0F172A]/90 p-1.5 rounded-full border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-sm">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
                      isActive
                        ? 'bg-slate-900 text-white dark:bg-emerald-600'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            {/* Theme Toggle + Connect + Mobile Burger */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="p-2 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50 transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
              </button>

              <a
                href="#connect"
                className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl transition-colors"
              >
                Connect
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-300 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white/95 dark:bg-[#090D16]/95 border-b border-slate-200 dark:border-slate-800 backdrop-blur-2xl overflow-hidden"
            >
              <div className="px-4 py-5 space-y-2 text-sm">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-3 py-2 rounded-xl transition-colors ${
                        isActive
                          ? 'bg-slate-900 text-white dark:bg-emerald-600 font-semibold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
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
                  className="w-full py-2.5 px-3 text-xs font-mono text-[#00FF66] bg-slate-900 border border-emerald-500/30 rounded-xl flex items-center justify-center gap-2"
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
