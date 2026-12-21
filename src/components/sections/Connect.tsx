import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, ContactRound, Copy, Mail } from 'lucide-react';
import { SiCredly, SiGithub, SiInstagram, SiLeetcode, SiYoutube } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { useSiteConfig } from '../../context/SiteContext';
import { isPlaceholder } from '../ui/TodoBadge';
import { novaReveal } from '../../utils/motion';
import { downloadVCard } from '../../utils/vcard';

export const Connect: React.FC = () => {
  const { config } = useSiteConfig();
  const { socials, profile } = config;

  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailAddress = !isPlaceholder(profile.email)
    ? profile.email!
    : !isPlaceholder(socials.email)
      ? socials.email
      : '';

  const handleCopyEmail = () => {
    if (!emailAddress) return;
    navigator.clipboard?.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const socialLinks = [
    { name: 'GitHub', url: socials.github, icon: SiGithub },
    { name: 'LinkedIn', url: socials.linkedin, icon: FaLinkedin },
    { name: 'LeetCode', url: socials.leetcode || '', icon: SiLeetcode },
    { name: 'YouTube', url: socials.youtube, icon: SiYoutube },
    { name: 'Credly', url: socials.credly || '', icon: SiCredly },
    { name: 'Instagram', url: socials.instagram, icon: SiInstagram },
    { name: 'Topmate', url: socials.topmate, icon: ArrowUpRight }
  ].filter((item) => !isPlaceholder(item.url));

  return (
    <section
      id="contact"
      className="relative min-h-[85vh] bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans flex flex-col justify-center overflow-hidden scroll-mt-20"
    >
      {/* Subtle monochrome architectural grid + scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--text-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)',
          backgroundSize: '44px 44px'
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, var(--bg-primary) 0%, transparent 28%, transparent 72%, var(--bg-primary) 100%)'
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 py-24 md:py-32">
        <div className="w-full flex flex-col lg:flex-row gap-14 lg:gap-20 items-start lg:items-center">
          {/* Left column */}
          <motion.div {...novaReveal} className="w-full lg:w-6/12 flex flex-col items-start">
            <div className="mb-7">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] backdrop-blur-md px-3.5 py-1.5 text-[10px] md:text-[11px] uppercase tracking-[0.26em] text-[var(--text-secondary)]">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-halo" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span>{profile.availability}</span>
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-7 leading-[0.95]">
              <span className="chrome-text block pb-[0.06em]">Get in touch</span>
            </h2>

            <p className="text-[var(--text-secondary)] text-base md:text-lg font-light leading-relaxed max-w-md">
              {profile.pitch}
            </p>

            <div className="flex flex-wrap gap-3 mt-10">
              {emailAddress && (
                <a
                  href={`mailto:${emailAddress}`}
                  className="group px-6 py-3.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-medium inline-flex items-center gap-2.5 shadow-lg shadow-black/20 transition-colors duration-300 hover:bg-[var(--accent-hover)]"
                >
                  <span>Send an email</span>
                  <Mail
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}

              <button
                type="button"
                onClick={() => downloadVCard(config)}
                className="cursor-pointer px-6 py-3.5 rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] text-sm inline-flex items-center gap-2.5 backdrop-blur-md transition-colors duration-300 hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] hover:border-[var(--accent)]"
              >
                <ContactRound className="w-4 h-4" aria-hidden="true" />
                <span>Save vCard (.vcf)</span>
              </button>

              {!isPlaceholder(socials.linkedin) && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-6 py-3.5 rounded-full border border-[var(--border-hairline)] text-[var(--text-primary)] text-sm inline-flex items-center gap-2 backdrop-blur-md transition-colors duration-300 hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] hover:border-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </motion.div>

          {/* Right column: 4-row bordered glass card */}
          <motion.div {...novaReveal} className="w-full lg:w-6/12 flex lg:items-center">
            <div className="w-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] backdrop-blur-xl shadow-[0_24px_70px_-20px_rgba(0,0,0,0.45)] overflow-hidden divide-y divide-[var(--border-subtle)]">
              {/* Row 1: EMAIL */}
              <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-5 md:py-6 transition-colors duration-300 hover:bg-[var(--bg-card-hover)]">
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.28em] text-[var(--text-subtle)] mb-2">
                    EMAIL
                  </span>
                  {emailAddress ? (
                    <a
                      href={`mailto:${emailAddress}`}
                      className="block text-base md:text-lg tracking-wide text-[var(--text-primary)] hover:opacity-80 transition-opacity break-all"
                    >
                      {emailAddress}
                    </a>
                  ) : (
                    <span className="block text-base md:text-lg text-[var(--text-muted)]">
                      Unavailable
                    </span>
                  )}
                </div>

                {emailAddress && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="cursor-pointer shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/40 text-[11px] font-mono text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Row 2: PHONE */}
              <a
                href={profile.phone ? `tel:${profile.phone.replace(/\s+/g, '')}` : '#contact'}
                className="group/row flex items-center justify-between gap-4 px-6 md:px-8 py-5 md:py-6 transition-colors duration-300 hover:bg-[var(--bg-card-hover)] outline-none focus-visible:bg-[var(--bg-card-hover)]"
              >
                <span className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.28em] text-[var(--text-subtle)] mb-2">
                    PHONE
                  </span>
                  <span className="block text-base md:text-lg tracking-wide text-[var(--text-primary)]">
                    {profile.phone || 'By request'}
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-[var(--text-muted)] opacity-60 transition-transform duration-300 group-hover/row:opacity-100 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* Row 3: BASED IN */}
              <div className="px-6 md:px-8 py-5 md:py-6">
                <span className="block text-[10px] font-mono uppercase tracking-[0.28em] text-[var(--text-subtle)] mb-2">
                  BASED IN
                </span>
                <span className="block text-base md:text-lg tracking-wide text-[var(--text-primary)]">
                  {profile.location}
                </span>
              </div>

              {/* Row 4: ELSEWHERE */}
              <div className="px-6 md:px-8 py-6 md:py-7">
                <p className="text-[10px] font-mono uppercase tracking-[0.28em] text-[var(--text-subtle)] mb-4">
                  ELSEWHERE
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {socialLinks.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.name}
                        title={item.name}
                        className="w-11 h-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] flex items-center justify-center transition-colors duration-300 hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] hover:border-[var(--accent)]"
                      >
                        <IconComponent className="w-4 h-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
