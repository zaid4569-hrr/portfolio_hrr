import React from 'react';
import { motion } from 'framer-motion';
import { useSiteConfig } from '../../context/SiteContext';
import { novaReveal, novaStagger } from '../../utils/motion';

export const Education: React.FC = () => {
  const { config } = useSiteConfig();
  const { education } = config;

  return (
    <section id="education" className="py-20 sm:py-24 relative scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...novaReveal} className="mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Academic Foundation
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
            Education<span className="text-[#059669] dark:text-emerald-400">.</span>
          </h2>
        </motion.div>

        <div className="border-t border-slate-200 dark:border-slate-800">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              {...novaStagger(idx, 0.06)}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 border-b border-slate-200 dark:border-slate-800 items-baseline"
            >
              <div className="md:col-span-3 font-mono text-xs text-slate-600 dark:text-slate-400">
                {edu.period}
              </div>

              <div className="md:col-span-5">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#0F172A] dark:text-slate-50">
                  {edu.institution}
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-400 mt-0.5">
                  {edu.degree}
                </p>
              </div>

              <div className="md:col-span-4 md:text-right">
                {edu.grade && (
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/30">
                    {edu.grade}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
