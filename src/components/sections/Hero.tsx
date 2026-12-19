import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ContactRound, ArrowRight, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { downloadVCard } from '../../utils/vcard';

const MARQUEE_ITEMS = [
  '2ND PLACE · HYPERTHON 2026',
  'SIH 2026 BUILDER',
  'AWS & GOOGLE CLOUD BADGES',
  'ETHICAL HACKING (98.67%)',
  'GEEKSFORGEEKS CAMPUS MANTRI',
  'FULL-STACK · UI/UX · VIDEO EDITING'
];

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

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#07090F] border-b border-slate-800/80">
      {/* Seamless Full-Viewport Portrait Background Blending into #07090F */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute right-[8%] top-[18%] w-[420px] h-[420px] rounded-full blur-[140px] opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.55), rgba(59,130,246,0.25), transparent 70%)'
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 72% 88% at 78% 45%, rgba(0,0,0,0.95) 30%, rgba(0,0,0,0.5) 58%, transparent 84%)',
            maskImage:
              'radial-gradient(ellipse 72% 88% at 78% 45%, rgba(0,0,0,0.95) 30%, rgba(0,0,0,0.5) 58%, transparent 84%)'
          }}
        >
          <img
            src={profile.avatar}
            alt={`${profile.name} Editorial Portrait`}
            className="w-full h-full object-cover object-top md:object-[78%_top] opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07090F] via-[#07090F]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090F] via-transparent to-[#07090F]/65" />
        </div>
      </div>

      {/* Main Left-Aligned Candidate Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 pt-36 pb-16 flex-1 flex items-center">
        <div className="max-w-3xl space-y-6">
          {/* Candidate Availability Kicker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B0F19]/90 border border-emerald-500/35 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              OPEN FOR INTERNSHIPS · 2ND YEAR B.TECH CSE
            </span>
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
              {profile.name} · {profile.location}
            </span>
          </motion.div>

          {/* Oversized EITS-Style Multi-Discipline Statement Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="eits-display text-white uppercase"
          >
            Securing Systems.{' '}
            <span className="block">Building Interfaces.</span>
            <span className="block accent-text-gradient">Scaling in the Cloud.</span>
          </motion.h1>

          {/* Dynamic Role Line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-sm sm:text-lg flex flex-wrap items-center gap-2.5 min-h-[2rem]"
          >
            <span className="text-slate-400">Candidate Track —</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="font-bold text-cyan-400"
              >
                {profile.roles[roleIndex] || 'Cybersecurity & SOC / WAPT Intern'}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* 3 High-Conversion Recruiter CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <button
              type="button"
              onClick={() => downloadVCard(config)}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 rounded-xl shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <ContactRound className="w-4 h-4" />
              <span>Download Contact Card (vCard .vcf)</span>
            </button>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B0F19]/90 hover:bg-slate-800/80 backdrop-blur-md border border-slate-700 hover:border-cyan-400/50 rounded-xl transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Explore Projects &amp; Demos</span>
            </a>

            <a
              href="#connect"
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
            >
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span>Hire / Connect with Me</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* EITS Infinite-Scrolling Credential Marquee Ticker */}
      <div className="relative z-10 w-full border-t border-slate-800/90 bg-[#0B0F19]/85 backdrop-blur-md py-3.5 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 px-6 text-xs font-mono uppercase tracking-widest text-slate-300 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
