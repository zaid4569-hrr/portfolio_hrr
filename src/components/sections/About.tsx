import React from 'react';
import { motion } from 'framer-motion';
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
    { label: 'Role', value: 'GeeksforGeeks Campus Mantri' },
    { label: 'Availability', value: profile.availability }
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-24 relative scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...novaReveal} className="mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Introduction
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
            About<span className="text-[#059669] dark:text-emerald-400">.</span>
          </h2>
          <p className="mt-4 text-slate-700 dark:text-slate-400 text-sm sm:text-base max-w-3xl leading-relaxed">
            {profile.aboutBio}
          </p>
        </motion.div>

        {/* Full-Width Editorial Information Lines Sliding In From Right */}
        <motion.div
          initial={{ opacity: 0, x: 64 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8 mb-16"
        >
          <div className="max-w-4xl">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-slate-50 leading-snug">
              {profile.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-700 dark:text-slate-400 leading-relaxed">
              Focused on Web &amp; API Penetration Testing (WAPT), SOC/EDR telemetry analysis, and network infrastructure auditing while actively contributing to national hackathons and campus developer outreach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-slate-200 dark:border-slate-800">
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
                className="flex flex-wrap items-baseline justify-between gap-2 py-4 border-b border-slate-200 dark:border-slate-800 text-xs sm:text-sm"
              >
                <span className="font-mono text-[#047857] dark:text-emerald-400 uppercase tracking-wider text-[11px] font-semibold">
                  {fact.label}
                </span>
                <span className="text-[#0F172A] dark:text-slate-100 font-medium text-right break-words">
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
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">
              Core Focus Areas
            </p>
            <div className="flex flex-wrap gap-2">
              {interests.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono text-slate-700 dark:text-slate-200 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Open Typographic Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-slate-200 dark:border-slate-800">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              {...novaStagger(idx, 0.06)}
              className="text-center lg:text-left lg:pl-6 lg:first:pl-0 lg:border-l lg:first:border-l-0 border-slate-200 dark:border-slate-800"
            >
              <p className="font-mono text-3xl sm:text-4xl font-extrabold accent-text-gradient">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                {stat.label}
              </p>
              {stat.sublabel && (
                <p className="mt-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {stat.sublabel}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
