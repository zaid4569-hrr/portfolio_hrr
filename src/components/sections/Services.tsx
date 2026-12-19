import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Cloud, Code2, Layout, Video, ArrowUpRight } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';
import { novaReveal, novaStagger } from '../../utils/motion';
import type { ServiceItem } from '../../types';

export const Services: React.FC = () => {
  const { config } = useSiteConfig();
  const { services } = config;

  const getIcon = (icon: ServiceItem['icon']) => {
    switch (icon) {
      case 'shield':
        return <Shield className="w-5 h-5" />;
      case 'cloud':
        return <Cloud className="w-5 h-5" />;
      case 'code':
        return <Code2 className="w-5 h-5" />;
      case 'layout':
        return <Layout className="w-5 h-5" />;
      case 'video':
        return <Video className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-24 relative scroll-mt-24 border-b border-slate-800/80 bg-[#07090F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          {...novaReveal}
          className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-400">
              DAY-1 INTERNSHIP READINESS
            </p>
            <h2 className="mt-2 eits-h2 text-white uppercase">
              Core Capabilities &amp; Role Tracks<span className="text-cyan-400">.</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Five target engineering and creative tracks I am ready to contribute to as a second-year B.Tech CSE intern.
          </p>
        </motion.div>

        {/* 5 Role Tracks Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((track, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <motion.a
                key={track.id}
                href="#connect"
                {...novaStagger(idx, 0.06)}
                className="group relative rounded-2xl bg-[#0B0F19] border border-slate-800 p-7 hover:-translate-y-1 hover:border-cyan-500/45 hover:shadow-[0_0_32px_-12px_rgba(6,182,212,0.3)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-3xl sm:text-4xl font-extrabold text-slate-700 group-hover:text-cyan-400/80 transition-colors">
                      {num} <span className="text-cyan-500/50">/</span>
                    </span>

                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center">
                        {getIcon(track.icon)}
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
                    {track.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {track.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-slate-800/80">
                  {track.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-[#07090F] text-cyan-300 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
