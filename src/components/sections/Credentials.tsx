import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteConfig } from '../../context/SiteContext';
import { novaReveal } from '../../utils/motion';
import { isPlaceholder } from '../ui/TodoBadge';

const CRED_FILTERS = ['All', 'Certificate', 'Hackathon', 'Badge'] as const;

export const Credentials: React.FC = () => {
  const { config } = useSiteConfig();
  const { credentials } = config;
  const [activeTab, setActiveTab] = useState<string>('All');

  const filtered =
    activeTab === 'All'
      ? credentials
      : credentials.filter((c) => c.category === activeTab);

  const getTabLabel = (tab: string) => {
    if (tab === 'All') return `All (${credentials.length})`;
    if (tab === 'Certificate') return 'Certifications';
    if (tab === 'Hackathon') return 'Hackathons & Achievements';
    return 'Verified Badges';
  };

  return (
    <section id="credentials" className="py-20 sm:py-24 relative scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          {...novaReveal}
          className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Credentials &amp; Recognition
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
              Certificates<span className="text-[#059669] dark:text-emerald-400">.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CRED_FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                  activeTab === tab
                    ? 'bg-[#0F172A] text-white dark:bg-emerald-600 shadow-sm'
                    : 'bg-white dark:bg-[#0F172A] text-slate-700 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {getTabLabel(tab)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Clean Executive Typographic List */}
        <div className="border-t border-slate-200 dark:border-slate-800">
          <AnimatePresence mode="popLayout">
            {filtered.map((cred) => {
              const hasDate = !isPlaceholder(cred.date);
              return (
                <motion.div
                  layout
                  key={cred.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-4 sm:py-5 border-b border-slate-200 dark:border-slate-800 items-baseline hover:bg-white dark:hover:bg-[#0F172A]/60 px-3 -mx-3 rounded-lg transition-colors"
                >
                  <div className="md:col-span-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-semibold">
                      {cred.category}
                    </span>
                  </div>

                  <div className="md:col-span-5">
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#0F172A] dark:text-slate-50">
                      {cred.title}
                    </h3>
                  </div>

                  <div className="md:col-span-3 text-xs sm:text-sm text-slate-700 dark:text-slate-400">
                    {cred.issuer}
                  </div>

                  <div className="md:col-span-2 md:text-right font-mono text-xs text-slate-600 dark:text-slate-400 flex md:justify-end items-center gap-2">
                    {cred.score && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/30">
                        {cred.score}
                      </span>
                    )}
                    {hasDate && <span>{cred.date}</span>}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
