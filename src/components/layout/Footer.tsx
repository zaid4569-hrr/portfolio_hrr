import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { isPlaceholder } from '../ui/TodoBadge';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Service', href: '#service' },
  { label: 'Project', href: '#project' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Play', href: '#play' },
  { label: 'Contact', href: '#contact' }
] as const;

export const Footer: React.FC = () => {
  const { config } = useSiteConfig();
  const email = !isPlaceholder(config.profile.email)
    ? config.profile.email
    : !isPlaceholder(config.socials.email)
      ? config.socials.email
      : '';

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 46% at 78% 0%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 68%)'
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1560px] px-5 pb-8 pt-16 sm:px-8 md:pt-24 lg:px-12">
        {/* CTA band */}
        <div className="flex flex-col gap-8 border-b border-[var(--border-subtle)] pb-12 md:flex-row md:items-end md:justify-between md:gap-12 md:pb-14">
          <div className="max-w-3xl">
            <span className="eyebrow">08 — Next move / Say hello</span>
            <h2 className="mt-5 text-[clamp(2.4rem,5.8vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.05em]">
              <span className="chrome-text block">Have a system</span>
              <span className="block">
                <span className="font-editorial-serif normal-case tracking-[-0.02em] text-[var(--text-secondary)]">
                  worth hardening
                </span>
                <span className="text-[var(--signal)]">?</span>
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            {email && (
              <a
                href={`mailto:${email}`}
                className="group inline-flex max-w-full items-center gap-2.5 rounded-full bg-[var(--accent)] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-contrast)] transition-colors duration-300 hover:bg-[var(--accent-hover)] sm:text-xs"
              >
                <span className="truncate normal-case tracking-[0.04em]">{email}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-subtle)]">
              {config.profile.availability}
            </p>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="relative select-none py-10 md:py-14" aria-hidden="true">
          <p className="font-black uppercase leading-[0.82] tracking-[-0.06em]">
            <span className="block text-[clamp(3.3rem,11.4vw,11rem)] text-[var(--text-primary)]">
              HARSHAL
            </span>
            <span className="chrome-text block text-[clamp(3.3rem,11.4vw,11rem)]">ROKDE</span>
          </p>
          <span className="mt-5 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--text-subtle)]">
            <span className="h-px w-8 bg-[var(--accent)]" />
            Security · Cloud · Interface — Since 2025
          </span>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse justify-between gap-5 border-t border-[var(--border-subtle)] pt-6 text-xs md:flex-row md:items-center">
          <p className="font-mono text-[10.5px] tracking-[0.04em] text-[var(--text-muted)]">
            © 2026 {config.profile.name}. All rights reserved.
          </p>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
            <span className="hidden h-3 w-px bg-[var(--border-subtle)] md:inline" aria-hidden="true" />
            <a
              href="#home"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
