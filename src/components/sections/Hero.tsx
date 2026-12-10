import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, FileText, ArrowRight, ShieldCheck, ExternalLink, ChevronDown } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { isPlaceholder } from '../ui/TodoBadge';

export const Hero: React.FC = () => {
  const { config } = useSiteConfig();
  const { profile } = config;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (profile.roles.length === 0) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [profile.roles]);

  const hasResume = !isPlaceholder(profile.resumeUrl);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#F8FAFC] dark:bg-[#090D16] border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-300">
      {/* Dark Mode Only: Full-Bleed Dominant Kelly-Style Portrait Background */}
      <div className="hidden dark:block absolute inset-0 z-0">
        <img
          src={profile.avatar}
          alt={`${profile.name} Editorial Portrait`}
          className="w-full h-full object-cover object-top md:object-[76%_top] opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090D16] via-[#090D16]/82 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-transparent to-[#090D16]/60" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 76% 36%, rgba(16, 185, 129, 0.12), transparent 52%)'
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex gap-5">
            {/* Vertical Accent Bar: #059669 -> #CBD5E1 in Light Mode, #10B981 -> #8B5CF6 in Dark Mode */}
            <div className="hidden sm:flex flex-col items-center pt-2">
              <div className="w-4 h-4 rounded-full bg-[#059669] dark:bg-[#10B981] shadow-sm dark:shadow-[0_0_18px_#10B981]" />
              <div className="w-1 flex-1 rounded-full bg-gradient-to-b from-[#059669] via-slate-300 to-transparent dark:from-[#10B981] dark:via-[#8B5CF6]/60 dark:to-transparent mt-1" />
            </div>

            <div className="space-y-5 flex-1">
              {/* Status & Location Pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-2.5"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-[#0F172A]/90 dark:backdrop-blur-md dark:border-[#10B981]/35 text-[11px] font-mono dark:text-[#10B981]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#059669] dark:bg-[#10B981] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#059669] dark:bg-[#10B981]" />
                  </span>
                  <span>{(profile.availability || 'Open for Internships & Hackathons').toUpperCase()}</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 shadow-xs dark:shadow-none dark:bg-[#0F172A]/85 dark:backdrop-blur-md dark:border-white/10 text-[11px] font-mono dark:text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-[#059669] dark:text-[#10B981]" />
                  <span>{profile.location}</span>
                </div>
              </motion.div>

              {/* Editorial Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-[1.05]"
              >
                {profile.name}
                <span className="text-[#059669] dark:text-[#10B981]">.</span>
              </motion.h1>

              {/* Rotating Role Subtitle */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-base sm:text-xl flex flex-wrap items-center gap-2 min-h-[2rem]"
              >
                <span className="text-slate-600 dark:text-slate-300">I&apos;m a</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="font-bold text-[#047857] dark:text-[#10B981] underline decoration-[#059669]/60 dark:decoration-[#8B5CF6] decoration-2 underline-offset-4"
                  >
                    {profile.roles[roleIndex] || 'Cybersecurity Learner'}
                  </motion.span>
                </AnimatePresence>
              </motion.div>

              {/* Concise 2-Line Hero Pitch */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed"
              >
                {profile.pitch}
              </motion.p>

              {/* Primary CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl shadow-sm dark:shadow-lg dark:shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
                >
                  <span>About Me</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0F172A] bg-white hover:bg-[#F1F5F9] border border-slate-300 dark:text-white dark:bg-[#0F172A]/85 dark:hover:bg-slate-800 dark:backdrop-blur-md dark:border-white/15 dark:hover:border-emerald-500/50 rounded-xl transition-all"
                >
                  <ShieldCheck className="w-4 h-4 text-[#059669] dark:text-[#10B981]" />
                  <span>View Projects</span>
                </a>

                {hasResume ? (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0F172A] bg-white hover:bg-[#F1F5F9] border border-slate-300 dark:text-slate-200 dark:hover:text-white dark:bg-white/5 dark:hover:bg-white/10 dark:border-transparent rounded-xl transition-all"
                  >
                    <FileText className="w-4 h-4 text-[#059669] dark:text-[#10B981]" />
                    <span>Resume</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-3 text-xs font-mono text-slate-600 bg-white border border-slate-300 dark:text-slate-300 dark:bg-[#0F172A]/75 dark:backdrop-blur-md dark:border-white/10 rounded-xl">
                    <FileText className="w-3.5 h-3.5 text-[#059669] dark:text-[#8B5CF6]" />
                    <span>Resume · Coming Soon</span>
                  </span>
                )}
              </motion.div>
            </div>
          </div>

          {/* Light Mode Only: Cleanly Framed Portrait with Soft Elevation Shadow */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="dark:hidden lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-3 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.08)]">
              <div className="relative aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-full object-cover object-[72%_top]"
                />
              </div>
              <div className="mt-3 px-2 py-1 flex items-center justify-between text-xs font-mono text-slate-600">
                <span className="font-semibold text-[#0F172A]">{profile.degreeShort}</span>
                <span className="text-[#059669] font-semibold">SIH &apos;26 · HYPERTHON</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors z-10"
      >
        <div className="w-7 h-11 rounded-full border-2 border-slate-300 dark:border-white/25 flex justify-center p-1.5 backdrop-blur-sm">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-2.5 rounded-full bg-[#059669] dark:bg-[#10B981]"
          />
        </div>
        <ChevronDown className="w-3.5 h-3.5 opacity-60" />
      </a>
    </section>
  );
};
