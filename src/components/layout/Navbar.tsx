import React, { useState, useEffect, useMemo } from 'react';
import { useSiteConfig } from '../../context/SiteContext';
import { ThemeToggle } from '../ui/ThemeToggle';

const NAV_LINKS = [
  { id: 'home', name: 'HOME', href: '#home' },
  { id: 'about', name: 'ABOUT', href: '#about' },
  { id: 'service', name: 'SERVICE', href: '#service' },
  { id: 'project', name: 'PROJECT', href: '#project' },
  { id: 'credentials', name: 'CREDENTIALS', href: '#credentials' },
  { id: 'play', name: 'PLAY', href: '#play' },
  { id: 'contact', name: 'CONTACT', href: '#contact' }
] as const;

export const Navbar: React.FC = () => {
  const { config } = useSiteConfig();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [introStage, setIntroStage] = useState<string>(() =>
    typeof document !== 'undefined'
      ? (document.documentElement.dataset.introStage ?? 'settled')
      : 'settled'
  );

  useEffect(() => {
    const syncStage = (nextStage?: string) => {
      if (nextStage) {
        setIntroStage(nextStage);
      } else if (document.documentElement.dataset.introStage) {
        setIntroStage(document.documentElement.dataset.introStage);
      }
    };

    const handleIntroStage = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      syncStage(customEvent.detail);
    };

    window.addEventListener('harshal:intro-stage', handleIntroStage);
    const rafId = window.requestAnimationFrame(() => syncStage());

    return () => {
      window.removeEventListener('harshal:intro-stage', handleIntroStage);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isIntroSettled = introStage === 'settled';

  const nameParts = useMemo(() => {
    const parts = config.profile.name.trim().split(/\s+/);
    return {
      first: (parts[0] || 'HARSHAL').toUpperCase(),
      rest: parts.slice(1).join(' ').toUpperCase()
    };
  }, [config.profile.name]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    const rafId = window.requestAnimationFrame(handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const elements = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );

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

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <nav
        aria-label="Main"
        aria-hidden={!isIntroSettled ? true : undefined}
        className={`fixed top-0 left-0 w-full z-50 transition-[opacity,transform,background-color,border-color,backdrop-filter] duration-500 ${
          isIntroSettled
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-2'
        } ${
          scrolled
            ? 'bg-[var(--bg-nav-scrolled)] backdrop-blur-xl border-b border-[var(--border-subtle)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="h-[70px] md:h-[78px] px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
          <a
            href="#home"
            aria-label={config.profile.name}
            className={`group relative z-50 font-black uppercase text-sm sm:text-xl md:text-2xl leading-none text-[var(--text-primary)] rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-primary)] shrink-0 overflow-hidden transition-[transform,opacity,letter-spacing] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isIntroSettled
                ? 'opacity-100 translate-y-0 tracking-widest'
                : 'opacity-0 translate-y-3 tracking-[0.28em]'
            }`}
          >
            <span className="inline-block transition-colors duration-300 group-hover:text-[var(--accent)]">
              {nameParts.first}
              {nameParts.rest && (
                <span className="hidden sm:inline">&nbsp;{nameParts.rest}</span>
              )}
            </span>
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100" />
          </a>

          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <ul className="flex items-center gap-5 xl:gap-7">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative block py-1 text-xs xl:text-sm uppercase tracking-wider font-medium transition-colors duration-300 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-primary)] ${
                        isActive
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--accent)]'
                      }`}
                    >
                      {link.name}
                      <span
                        className={`absolute -bottom-0.5 left-0 h-px w-full bg-[var(--accent)] origin-left transition-transform duration-300 ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <ThemeToggle />
          </div>

          <div className="flex lg:hidden items-center gap-2.5">
            <ThemeToggle />

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-sm text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span
                className={`block h-px w-6 bg-current transition-transform duration-300 ${
                  mobileMenuOpen ? 'translate-y-[3.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-px w-6 bg-current transition-transform duration-300 ${
                  mobileMenuOpen ? '-translate-y-[3.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`h-px w-full origin-left bg-[var(--accent)] transition-opacity duration-300 ${
            scrolled ? 'opacity-70' : 'opacity-0'
          }`}
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </nav>

      <div
        id="mobile-menu"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-[var(--bg-mobile-menu)] transition-[opacity,visibility] duration-300 lg:hidden ${
          mobileMenuOpen
            ? 'visible opacity-100 pointer-events-auto'
            : 'invisible opacity-0 pointer-events-none'
        }`}
      >
        <ul className="flex flex-col items-center gap-6 sm:gap-8">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <li
                key={link.id}
                className={`transition-[transform,opacity] duration-300 ${
                  mobileMenuOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-5 opacity-0'
                }`}
                style={{
                  transitionDelay: mobileMenuOpen ? `${idx * 45}ms` : '0ms'
                }}
              >
                <a
                  href={link.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`block text-2xl sm:text-3xl font-black uppercase tracking-widest transition-colors duration-200 outline-none focus-visible:text-[var(--accent)] ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-primary)] hover:text-[var(--accent)]'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};
