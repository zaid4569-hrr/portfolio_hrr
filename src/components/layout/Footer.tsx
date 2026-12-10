import React from 'react';
import { Terminal, ArrowUp } from 'lucide-react';
import { SiGithub, SiYoutube, SiLeetcode, SiCredly } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { useSiteConfig } from '../../context/SiteContext';
import { isPlaceholder } from '../ui/TodoBadge';

export const Footer: React.FC = () => {
  const { config } = useSiteConfig();
  const { socials } = config;
  const year = 2026;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerSocials = [
    { name: 'GitHub', url: socials.github, icon: SiGithub },
    { name: 'LinkedIn', url: socials.linkedin, icon: FaLinkedin },
    { name: 'LeetCode', url: socials.leetcode || '', icon: SiLeetcode },
    { name: 'YouTube', url: socials.youtube, icon: SiYoutube },
    { name: 'Credly', url: socials.credly || '', icon: SiCredly }
  ].filter((s) => !isPlaceholder(s.url));

  return (
    <footer className="relative bg-white dark:bg-[#090D16] border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 py-12 text-sm font-mono z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-slate-900 dark:text-white text-base">
                {config.profile.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{config.profile.title}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {footerSocials.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#0F172A] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-all flex items-center gap-2 text-xs"
            title="Scroll to Top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          </button>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {year} {config.profile.name}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">About</a>
            <a href="#services" className="hover:text-slate-900 dark:hover:text-white transition-colors">Services</a>
            <a href="#projects" className="hover:text-slate-900 dark:hover:text-white transition-colors">Portfolio</a>
            <a href="#credentials" className="hover:text-slate-900 dark:hover:text-white transition-colors">Certificates</a>
            <a href="#connect" className="hover:text-slate-900 dark:hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
