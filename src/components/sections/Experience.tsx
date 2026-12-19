import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { novaReveal, novaStagger } from '../../utils/motion';

export const Experience: React.FC = () => {
  const { config } = useSiteConfig();
  const { experience } = config;

  return (
    <section id="experience" className="py-20 sm:py-24 relative scroll-mt-24 border-b border-slate-800/80 bg-[#07090F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...novaReveal} className="mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-400">
            LEADERSHIP &amp; COMMUNITY
          </p>
          <h2 className="mt-2 eits-h2 text-white uppercase">
            Experience<span className="text-cyan-400">.</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              {...novaStagger(idx, 0.08)}
              className="rounded-2xl bg-[#0B0F19] border border-slate-800 p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 pb-5 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-cyan-500/10 border border-blue-200 dark:border-cyan-500/25 text-[#2563EB] dark:text-cyan-400">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] dark:text-slate-50">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-mono text-[#2563EB] dark:text-cyan-400">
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
