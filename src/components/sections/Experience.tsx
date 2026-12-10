import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { novaReveal, novaStagger } from '../../utils/motion';

export const Experience: React.FC = () => {
  const { config } = useSiteConfig();
  const { experience } = config;

  return (
    <section id="experience" className="py-20 sm:py-24 relative scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...novaReveal} className="mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Leadership &amp; Community
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
            Experience<span className="text-[#059669] dark:text-emerald-400">.</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              {...novaStagger(idx, 0.08)}
              className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] dark:shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 pb-5 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-[#059669] dark:text-emerald-400">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] dark:text-slate-50">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-mono text-[#047857] dark:text-emerald-400">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {exp.badge && (
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30">
                      {exp.badge}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-slate-700 dark:text-slate-300 bg-[#F8FAFC] dark:bg-[#090D16] border border-slate-200 dark:border-slate-800">
                    <Calendar className="w-3.5 h-3.5 text-[#059669] dark:text-emerald-400" />
                    {exp.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-400 leading-relaxed">
                {exp.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
