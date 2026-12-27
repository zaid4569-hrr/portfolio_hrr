import React, { useState, useEffect, useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { ThemeToggle } from '../ui/ThemeToggle';

const NAV_LINKS = [
  { id: 'home', name: 'Home', href: '#home' },
  { id: 'about', name: 'About', href: '#about' },
  { id: 'stack', name: 'Stack', href: '#stack' },
  { id: 'service', name: 'Service', href: '#service' },
  { id: 'project', name: 'Project', href: '#project' },
  { id: 'credentials', name: 'Credentials', href: '#credentials' },
  { id: 'play', name: 'Play', href: '#play' },
  { id: 'contact', name: 'Contact', href: '#contact' },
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
      : 'settled',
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
      rest: parts.slice(1).join(' ').toUpperCase(),
      initials: `${(parts[0] || 'H')[0]}${(parts[1] || 'R')[0]}`.toUpperCase(),
    };
  }, [config.profile.name]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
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
      (el): el is HTMLElement => el !== null,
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
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 },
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
        className={`fixed inset-x-0 top-0 z-50 transition-[opacity,transform,background-color,border-color,backdrop-filter] duration-700 ${
          isIntroSettled
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-3 opacity-0'
        } ${
          scrolled
            ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-nav-scrolled)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[70px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6 md:h-[78px] lg:px-10">
          {/* Brand */}
          <a
            href="#home"
            aria-label={`${config.profile.name} — back to top`}
            className="group flex shrink-0 items-center gap-2.5 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-primary)] sm:gap-3"
          >
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--text-primary)] text-[11px] font-black tracking-tight text-[var(--bg-primary)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] md:h-9 md:w-9 md:text-xs"
            >
              {nameParts.initials}
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--accent)] md:text-sm">
                {nameParts.first}
                {nameParts.rest && <span className="hidden sm:inline"> {nameParts.rest}</span>}
              </span>
              <span className="mt-1 hidden font-mono text-[8.5px] uppercase tracking-[0.28em] text-[var(--text-subtle)] sm:block">
                Security · Cloud · Interface
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-4 lg:flex xl:gap-6">
            <ul className="flex items-center gap-1 xl:gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative block rounded-full px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] xl:px-3 xl:text-[11px] ${
                        isActive
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="relative z-10 flex items-center gap-1.5">
                        {link.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-2.5 -bottom-0.5 h-px origin-left bg-[var(--accent)] transition-transform duration-300 xl:inset-x-3 ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <span className="h-5 w-px bg-[var(--border-hairline)]" aria-hidden="true" />

            <ThemeToggle />

            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-contrast)] transition-colors duration-300 hover:bg-[var(--accent-hover)] xl:inline-flex"
            >
              Let&rsquo;s talk
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <ThemeToggle />

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="relative z-50 flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] outline-none transition-colors hover:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span
                className={`block h-px w-4 bg-current transition-transform duration-300 ${
                  mobileMenuOpen ? 'translate-y-[3.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-px w-4 bg-current transition-transform duration-300 ${
                  mobileMenuOpen ? '-translate-y-[3.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`h-px w-full origin-left bg-[var(--accent)] transition-opacity duration-300 ${
            scrolled ? 'opacity-60' : 'opacity-0'
          }`}
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[var(--bg-mobile-menu)] px-6 pb-8 pt-28 transition-[opacity,visibility] duration-500 lg:hidden ${
          mobileMenuOpen
            ? 'pointer-events-auto visible opacity-100'
            : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 80% 10%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 66%)',
          }}
        />

        <ul className="relative z-10 flex flex-col">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <li
                key={link.id}
                className={`border-b border-[var(--border-subtle)] transition-[transform,opacity] duration-500 ${
                  mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
                style={{ transitionDelay: mobileMenuOpen ? `${idx * 45}ms` : '0ms' }}
              >
                <a
                  href={link.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex items-baseline justify-between gap-4 py-3.5 outline-none transition-colors duration-200 focus-visible:text-[var(--accent)] ${
                    isActive ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                  }`}
                >
                  <span className="text-[2rem] font-black uppercase leading-none tracking-tight sm:text-4xl">
                    {link.name}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.24em] text-[var(--text-subtle)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="relative z-10 mt-8 flex flex-col gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
          <span>{config.profile.location}</span>
          {config.profile.email && (
            <a
              href={`mailto:${config.profile.email}`}
              className="normal-case tracking-[0.08em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
            >
              {config.profile.email}
            </a>
          )}
        </div>
      </div>
    </>
  );
};
