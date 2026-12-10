import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Mail, Phone, Send, CheckCircle2, Copy, Check, Loader2 } from 'lucide-react';
import { SiGithub, SiYoutube, SiInstagram, SiLeetcode, SiCredly } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { useSiteConfig } from '../../context/SiteContext';
import { isPlaceholder } from '../ui/TodoBadge';
import { novaReveal } from '../../utils/motion';

export const Connect: React.FC = () => {
  const { config } = useSiteConfig();
  const { socials, profile } = config;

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
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
      );
      window.location.href = `mailto:${socials.email}?subject=${subject}&body=${body}`;
      setIsSubmitting(false);
      setSentToast(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSentToast(false), 4500);
    }, 450);
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url: socials.github,
      icon: SiGithub
    },
    {
      name: 'LinkedIn',
      url: socials.linkedin,
      icon: FaLinkedin
    },
    {
      name: 'LeetCode',
      url: socials.leetcode || '',
      icon: SiLeetcode
    },
    {
      name: 'YouTube',
      url: socials.youtube,
      icon: SiYoutube
    },
    {
      name: 'Credly',
      url: socials.credly || '',
      icon: SiCredly
    },
    {
      name: 'Instagram',
      url: socials.instagram,
      icon: SiInstagram
    }
  ].filter((item) => !isPlaceholder(item.url));

  return (
    <section id="connect" className="py-20 sm:py-24 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...novaReveal} className="mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Get In Touch
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
            Contact<span className="text-[#059669] dark:text-emerald-400">.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
          {/* Contact Form */}
          <motion.div {...novaReveal} className="lg:col-span-7">
            <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] dark:shadow-sm">
              <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-slate-600 dark:text-slate-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="What's your name?"
                      value={formState.name}
                      onChange={(e) => {
                        setFormState({ ...formState, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#090D16] border text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-slate-200 dark:border-slate-800 focus:border-emerald-500'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-[11px] font-mono text-rose-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-slate-600 dark:text-slate-400 mb-1.5">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState({ ...formState, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#090D16] border text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-slate-200 dark:border-slate-800 focus:border-emerald-500'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] font-mono text-rose-500">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-slate-600 dark:text-slate-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Let's collaborate on cybersecurity, hackathons, or internships..."
                    value={formState.message}
                    onChange={(e) => {
                      setFormState({ ...formState, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#090D16] border text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
                      errors.message
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-slate-200 dark:border-slate-800 focus:border-emerald-500'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[11px] font-mono text-rose-500">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-60 transition-all shadow-sm"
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
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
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
                      className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-mono text-emerald-700 dark:text-emerald-400"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Email client opened! You can also copy {profile.email} directly.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>

          {/* Direct Contact & Minimalist Official Brand Social Bar */}
          <motion.div {...novaReveal} className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] dark:shadow-none space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Direct Email
              </p>

              {profile.email && (
                <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-[#090D16] border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-xs sm:text-sm font-mono text-slate-900 dark:text-slate-100 hover:text-emerald-600 dark:hover:text-emerald-400 truncate"
                    >
                      {profile.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy Email"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300 hover:border-emerald-500/50 transition-colors shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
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

              <div className="pt-2">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Profiles &amp; Channels
                </p>

                {/* Minimalist Official Brand SVG Links (No Topmate, Tight 2px Arrow Nudge) */}
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-50 dark:bg-[#090D16] border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors"
                      >
                        <IconComponent className="w-4 h-4 text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                        <span>{item.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-transform" />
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
