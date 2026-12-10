import React from 'react';
import { motion } from 'framer-motion';
import { useSiteConfig } from '../../context/SiteContext';
import { novaReveal, novaStagger } from '../../utils/motion';

export const Services: React.FC = () => {
  const { config } = useSiteConfig();
  const { services } = config;

  return (
    <section id="services" className="py-20 sm:py-24 relative scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...novaReveal} className="mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
            Services<span className="text-[#059669] dark:text-emerald-400">.</span>
          </h2>
          <p className="mt-4 text-slate-700 dark:text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Practical cybersecurity, network defense, and software engineering capabilities backed by hands-on labs and national hackathons.
          </p>
        </motion.div>

        {/* Architectural Numbered Index Layout (01. 02. 03...) */}
        <div className="border-t border-slate-200 dark:border-slate-800">
          {services.map((service, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <motion.div
                key={service.id}
                {...novaStagger(idx, 0.05)}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 border-b border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-[#0F172A]/70 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-xl transition-colors"
              >
                <div className="md:col-span-1 font-mono text-sm font-bold text-[#059669] dark:text-emerald-400 pt-1">
                  {num}.
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-bold text-[#0F172A] dark:text-slate-50 group-hover:text-[#059669] dark:group-hover:text-emerald-400 transition-colors">
                    {service.title}
                  </h3>
                </div>

                <div className="md:col-span-4">
                  <p className="text-sm text-slate-700 dark:text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="md:col-span-3 flex flex-wrap items-start md:justify-end gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-white dark:bg-[#090D16] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
