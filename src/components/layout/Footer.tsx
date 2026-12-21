import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Service', href: '#service' },
  { label: 'Project', href: '#project' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Play', href: '#play' },
  { label: 'Contact', href: '#contact' }
] as const;

export const Footer: React.FC = () => {
  const { config } = useSiteConfig();

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-primary)] text-[var(--text-muted)] w-full">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-16 pb-9">
        <div className="border-t border-[var(--border-subtle)] pt-6 flex flex-col-reverse md:flex-row md:items-center justify-between gap-5 text-xs">
          <p className="text-[var(--text-muted)]">
            © 2026 {config.profile.name}. All rights reserved.
          </p>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <span className="hidden md:inline h-3 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
            <a
              href="#home"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-300"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
