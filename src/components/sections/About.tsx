import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { novaReveal, novaStagger } from '../../utils/motion';

export const About: React.FC = () => {
  const { config } = useSiteConfig();
  const { profile, interests, stats } = config;

  const bioFacts = [
    { label: 'Degree', value: profile.degreeShort },
    { label: 'Location', value: profile.location },
    { label: 'Email', value: profile.email || 'Coming Soon' },
    { label: 'Phone', value: profile.phone || 'Coming Soon' },
    { label: 'Leadership', value: 'GeeksforGeeks Campus Mantri' },
    { label: 'Availability', value: profile.availability }
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-24 relative scroll-mt-24 border-b border-slate-800/80 overflow-x-hidden bg-[#07090F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* EITS Editorial Pull-Quote + Recruiter Quick-Scan Metrics Strip */}
        <motion.div
          {...novaReveal}
          className="mb-16 rounded-2xl bg-[#0B0F19] border border-slate-800 p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-400">
                <Quote className="w-4 h-4" />
                <span>ENGINEERING MINDSET</span>
              </div>

              <blockquote className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.15]">
                &ldquo;Whether hardening a network against OWASP threats, deploying cloud infrastructure, or crafting a high-converting UI—I build with precision, speed, and security-first discipline.&rdquo;
              </blockquote>

              <p className="text-xs font-mono text-slate-400">
                — {profile.name} · {profile.title}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-6 lg:border-l border-slate-800 lg:pl-10">
              {stats.map((m, idx) => (
                <motion.div key={m.id} {...novaStagger(idx, 0.06)}>
                  <p className="font-mono text-2xl sm:text-3xl font-extrabold accent-text-gradient">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-bold text-white">{m.label}</p>
                  {m.sublabel && (
                    <p className="mt-0.5 text-[11px] font-mono text-slate-400">{m.sublabel}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Introduction Header */}
        <motion.div {...novaReveal} className="mb-10">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-400">
            CANDIDATE PROFILE
          </p>
          <h2 className="mt-2 eits-h2 text-white uppercase">
            About<span className="text-cyan-400">.</span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            {profile.aboutBio}
          </p>
        </motion.div>

        {/* Full-Width Editorial Information Lines Sliding In From Right */}
        <motion.div
          initial={{ opacity: 0, x: 64 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-slate-800">
            {bioFacts.map((fact, idx) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="flex flex-wrap items-baseline justify-between gap-2 py-4 border-b border-slate-800 text-xs sm:text-sm"
              >
                <span className="font-mono text-cyan-400 uppercase tracking-wider text-[11px] font-semibold">
                  {fact.label}
                </span>
                <span className="text-slate-100 font-medium text-right break-words">
                  {fact.value}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="pt-1"
          >
            <p className="text-xs font-mono text-slate-400 mb-3 uppercase tracking-wider">
              Core Focus Areas
            </p>
            <div className="flex flex-wrap gap-2">
              {interests.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-mono text-slate-200 bg-[#0B0F19] border border-slate-800"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
