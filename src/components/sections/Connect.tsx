import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  ContactRound
} from 'lucide-react';
import { SiGithub, SiYoutube, SiInstagram, SiLeetcode, SiCredly } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { useSiteConfig } from '../../context/SiteContext';
import { isPlaceholder } from '../ui/TodoBadge';
import { novaReveal } from '../../utils/motion';
import { downloadVCard } from '../../utils/vcard';

const HIRING_ROLES = [
  'Cybersecurity Internship',
  'Cloud Role',
  'Web & UI/UX Internship',
  'Video Editing Role'
] as const;

export const Connect: React.FC = () => {
  const { config } = useSiteConfig();
  const { socials, profile } = config;

  const [hiringRole, setHiringRole] = useState<string>('Cybersecurity Internship');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentToast, setSentToast] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (!profile.email) return;
    navigator.clipboard?.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const validateForm = () => {
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!formState.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim()))
      nextErrors.email = 'Please enter a valid email address.';
    if (formState.message.trim().length < 10)
      nextErrors.message = 'Message must be at least 10 characters.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const cleanName = formState.name.trim();
      const cleanEmail = formState.email.trim();
      const cleanMessage = formState.message.trim();
      const subject = encodeURIComponent(`[${hiringRole}] Opportunity from ${cleanName}`);
      const body = encodeURIComponent(
        `Hiring Role: ${hiringRole}\nName: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`
      );
      window.location.href = `mailto:${socials.email}?subject=${subject}&body=${body}`;
      setIsSubmitting(false);
      setSentToast(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSentToast(false), 4500);
    }, 450);
  };

  const socialLinks = [
    { name: 'GitHub', url: socials.github, icon: SiGithub },
    { name: 'LinkedIn', url: socials.linkedin, icon: FaLinkedin },
    { name: 'LeetCode', url: socials.leetcode || '', icon: SiLeetcode },
    { name: 'YouTube', url: socials.youtube, icon: SiYoutube },
    { name: 'Credly', url: socials.credly || '', icon: SiCredly },
    { name: 'Instagram', url: socials.instagram, icon: SiInstagram }
  ].filter((item) => !isPlaceholder(item.url));

  return (
    <section id="connect" className="py-20 sm:py-24 relative scroll-mt-24 bg-[#07090F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...novaReveal} className="mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-400">
            TALK OR ACTION
          </p>
          <h2 className="mt-2 eits-h2 text-white uppercase">
            Let&apos;s Build &amp; Secure{' '}
            <span className="accent-text-gradient">Together.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Conversational Hiring Selector + Form */}
          <motion.div {...novaReveal} className="lg:col-span-7">
            <div className="rounded-2xl bg-[#0B0F19] border border-slate-800 p-6 sm:p-8 shadow-2xl">
              <div className="mb-6 pb-6 border-b border-slate-800 space-y-3">
                <p className="font-display text-base sm:text-lg font-bold text-slate-200 leading-relaxed flex flex-wrap items-center gap-2">
                  <span>I am hiring for a</span>
                  <select
                    aria-label="Select hiring role"
                    value={hiringRole}
                    onChange={(e) => setHiringRole(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-[#07090F] border border-cyan-500/40 text-cyan-400 font-mono text-sm focus:outline-none focus:border-cyan-400"
                  >
                    {HIRING_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                  <span>.</span>
                </p>
              </div>

              <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-slate-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Recruiter / Team Lead Name"
                      value={formState.name}
                      onChange={(e) => {
                        setFormState({ ...formState, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-[#07090F] border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.name ? 'border-rose-500' : 'border-slate-800 focus:border-cyan-400'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-[11px] font-mono text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-slate-400 mb-1.5">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@company.com"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState({ ...formState, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-[#07090F] border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.email ? 'border-rose-500' : 'border-slate-800 focus:border-cyan-400'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] font-mono text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-slate-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder={`Share details about the ${hiringRole.toLowerCase()}...`}
                    value={formState.message}
                    onChange={(e) => {
                      setFormState({ ...formState, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-[#07090F] border text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.message ? 'border-rose-500' : 'border-slate-800 focus:border-cyan-400'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[11px] font-mono text-rose-400">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 disabled:opacity-60 transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Preparing...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  {profile.phone && (
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{profile.phone}</span>
                    </a>
                  )}
                </div>

                <AnimatePresence>
                  {sentToast && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono text-emerald-400"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Email client opened! You can also copy {profile.email} directly.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>

          {/* Direct Contact, Save vCard (.vcf) & Official Brand Social Bar */}
          <motion.div {...novaReveal} className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0B0F19] border border-slate-800 space-y-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Direct Recruiter Contact
                </p>

                {profile.email && (
                  <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-[#07090F] border border-slate-800 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-xs sm:text-sm font-mono text-slate-100 hover:text-cyan-400 truncate"
                      >
                        {profile.email}
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      title="Copy Email"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B0F19] border border-slate-800 text-[11px] font-mono text-slate-300 hover:border-cyan-400/50 transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => downloadVCard(config)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-mono font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 shadow-lg shadow-cyan-500/15 transition-all cursor-pointer"
                >
                  <ContactRound className="w-4 h-4" />
                  <span>Save vCard (.vcf) to Phone / Outlook</span>
                </button>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Profiles &amp; Channels
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#07090F] border border-slate-800 hover:border-cyan-400/50 text-xs font-medium text-slate-200 transition-colors"
                      >
                        <IconComponent className="w-4 h-4 text-slate-300 group-hover:text-cyan-400 transition-colors" />
                        <span>{item.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-transform" />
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
