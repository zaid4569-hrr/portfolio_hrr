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
      className="relative flex min-h-[85vh] scroll-mt-24 flex-col justify-center overflow-hidden bg-[var(--bg-primary)] font-sans text-[var(--text-primary)]"
    >
      {/* Blueprint grid + scrims */}
      <div aria-hidden="true" className="blueprint-grid pointer-events-none absolute inset-0 z-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 54% 56% at 82% 18%, color-mix(in srgb, var(--accent) 15%, transparent), transparent 66%), radial-gradient(ellipse 40% 44% at 4% 96%, color-mix(in srgb, var(--accent-amber) 9%, transparent), transparent 64%)'
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(to bottom, var(--bg-primary) 0%, transparent 22%, transparent 78%, var(--bg-primary) 100%)'
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1560px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="flex w-full flex-col items-start gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* Left column */}
          <motion.div {...novaReveal} className="flex w-full flex-col items-start lg:w-[54%]">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.24em] text-[var(--text-secondary)] backdrop-blur-md md:text-[10px]">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="animate-halo absolute inline-flex h-full w-full rounded-full bg-[var(--accent)]" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                </span>
                <span>{profile.availability}</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-subtle)]">
                07 — Contact / Open channel
              </span>
            </div>

            <h2 className="text-[clamp(3.2rem,8.4vw,7.4rem)] font-black uppercase leading-[0.86] tracking-[-0.055em]">
              <span className="chrome-text block">Let&rsquo;s</span>
              <span className="block">
                <span className="font-editorial-serif normal-case tracking-[-0.02em] text-[var(--text-secondary)]">
                  talk
                </span>
                <span className="-ml-[0.06em] text-[var(--signal)]">.</span>
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-[15px] font-light leading-relaxed text-[var(--text-secondary)] md:text-lg">
              {profile.pitch}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-2.5">
              {emailAddress && (
                <a
                  href={`mailto:${emailAddress}`}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[var(--accent-contrast)] transition-colors duration-300 hover:bg-[var(--accent-hover)]"
                >
                  <span>Send an email</span>
                  <Mail
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}

              <button
                type="button"
                onClick={() => downloadVCard(config)}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[var(--border-hairline)] px-6 py-3.5 text-[13px] font-medium text-[var(--text-primary)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <ContactRound className="h-4 w-4" aria-hidden="true" />
                <span>Save vCard (.vcf)</span>
              </button>

              {!isPlaceholder(socials.linkedin) && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] px-6 py-3.5 text-[13px] font-medium text-[var(--text-primary)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </motion.div>

          {/* Right column: comms card */}
          <motion.div {...novaReveal} className="flex w-full lg:w-[46%] lg:items-center">
            <div className="w-full divide-y divide-[var(--border-subtle)] overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.65)] backdrop-blur-xl">
              {/* 01 — EMAIL */}
              <div className="flex items-center justify-between gap-4 px-5 py-5 transition-colors duration-300 hover:bg-[var(--bg-card-hover)] sm:px-7 md:py-6">
                <div className="min-w-0">
                  <span className="mb-2 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.28em] text-[var(--text-subtle)]">
                    <span className="text-[var(--accent)]">01</span>
                    <span>Email</span>
                  </span>
                  {emailAddress ? (
                    <a
                      href={`mailto:${emailAddress}`}
                      className="block break-all text-[15px] tracking-wide text-[var(--text-primary)] transition-opacity hover:opacity-75 md:text-lg"
                    >
                      {emailAddress}
                    </a>
                  ) : (
                    <span className="block text-[15px] text-[var(--text-muted)] md:text-lg">
                      Unavailable
                    </span>
                  )}
                </div>

                {emailAddress && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10.5px] transition-colors duration-300 ${
                      copiedEmail
                        ? 'border-[var(--accent)] text-[var(--accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-primary)]/40 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* 02 — PHONE */}
              <a
                href={profile.phone ? `tel:${profile.phone.replace(/\s+/g, '')}` : '#contact'}
                className="group/row flex items-center justify-between gap-4 px-5 py-5 outline-none transition-colors duration-300 hover:bg-[var(--bg-card-hover)] focus-visible:bg-[var(--bg-card-hover)] sm:px-7 md:py-6"
              >
                <span className="min-w-0">
                  <span className="mb-2 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.28em] text-[var(--text-subtle)]">
                    <span className="text-[var(--accent)]">02</span>
                    <span>Phone</span>
                  </span>
                  <span className="block text-[15px] tracking-wide text-[var(--text-primary)] md:text-lg">
                    {profile.phone || 'By request'}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--text-muted)] opacity-60 transition-all duration-300 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-[var(--accent)] group-hover/row:opacity-100"
                  aria-hidden="true"
                />
              </a>

              {/* 03 — BASED IN */}
              <div className="px-5 py-5 sm:px-7 md:py-6">
                <span className="mb-2 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.28em] text-[var(--text-subtle)]">
                  <span className="text-[var(--accent)]">03</span>
                  <span>Based in</span>
                </span>
                <span className="block text-[15px] tracking-wide text-[var(--text-primary)] md:text-lg">
                  {profile.location}
                </span>
              </div>

              {/* 04 — ELSEWHERE */}
              <div className="px-5 py-5 sm:px-7 md:py-6">
                <p className="mb-4 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.28em] text-[var(--text-subtle)]">
                  <span className="text-[var(--accent)]">04</span>
                  <span>Elsewhere</span>
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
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
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] md:h-11 md:w-11"
                      >
                        <IconComponent className="h-4 w-4" aria-hidden="true" />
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
