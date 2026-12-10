import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Network,
  Server,
  CheckCircle2,
  Activity,
  Award,
  ExternalLink
} from 'lucide-react';
import {
  SiPython,
  SiC,
  SiKalilinux,
  SiWireshark,
  SiLinux,
  SiGit,
  SiGithubactions,
  SiPostman,
  SiBurpsuite,
  SiOwasp,
  SiGnubash,
  SiVirtualbox,
  SiVmware
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { useSiteConfig } from '../../context/SiteContext';
import { novaReveal } from '../../utils/motion';

export const Skills: React.FC = () => {
  const { config } = useSiteConfig();
  const { skills, socials } = config;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  const getSkillIcon = (name: string) => {
    const key = name.toLowerCase();
    if (key.includes('python')) return <SiPython className="w-3.5 h-3.5 text-[#3776AB]" />;
    if (key.includes('java') && !key.includes('script')) return <FaJava className="w-3.5 h-3.5 text-[#E76F00]" />;
    if (key === 'c' || key.includes('c/c++')) return <SiC className="w-3.5 h-3.5 text-slate-500 dark:text-[#A8B9CC]" />;
    if (key.includes('bash')) return <SiGnubash className="w-3.5 h-3.5 text-[#4EAA25]" />;
    if (key.includes('kali')) return <SiKalilinux className="w-3.5 h-3.5 text-[#557C93]" />;
    if (key.includes('wireshark')) return <SiWireshark className="w-3.5 h-3.5 text-[#1679A7]" />;
    if (key.includes('burp')) return <SiBurpsuite className="w-3.5 h-3.5 text-[#FF6633]" />;
    if (key.includes('owasp')) return <SiOwasp className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
    if (key.includes('postman')) return <SiPostman className="w-3.5 h-3.5 text-[#FF6C37]" />;
    if (key.includes('metasploit') || key.includes('nmap') || key.includes('vulnerability'))
      return <Shield className="w-3.5 h-3.5 text-indigo-600 dark:text-violet-400" />;
    if (key.includes('edr') || key.includes('siem') || key.includes('log') || key.includes('incident') || key.includes('threat'))
      return <Activity className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
    if (key.includes('linux')) return <SiLinux className="w-3.5 h-3.5 text-[#D97706]" />;
    if (key.includes('vmware')) return <SiVmware className="w-3.5 h-3.5 text-[#607078]" />;
    if (key.includes('virtualbox')) return <SiVirtualbox className="w-3.5 h-3.5 text-[#183A61]" />;
    if (key.includes('ospf') || key.includes('acl') || key.includes('tcp') || key.includes('firewall'))
      return <Network className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
    if (key.includes('packet tracer')) return <Server className="w-3.5 h-3.5 text-indigo-600 dark:text-violet-400" />;
    if (key.includes('github actions')) return <SiGithubactions className="w-3.5 h-3.5 text-[#2088FF]" />;
    if (key.includes('git')) return <SiGit className="w-3.5 h-3.5 text-[#F05032]" />;

    return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
  };

  return (
    <section id="skills" className="py-20 sm:py-24 relative scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          {...novaReveal}
          className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Technical Stack &amp; Badges
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
              Skills<span className="text-[#059669] dark:text-emerald-400">.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', ...skills.map((s) => s.category)].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0F172A] text-white dark:bg-emerald-600 shadow-sm'
                    : 'bg-white dark:bg-[#0F172A] text-slate-700 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Clean Typographic Rows (Replacing Bulky Nested Cards) */}
        <div className="border-t border-slate-200 dark:border-slate-800">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((group) => (
              <motion.div
                layout
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 border-b border-slate-200 dark:border-slate-800 items-start"
              >
                <div className="md:col-span-4">
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50">
                    {group.category}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    {group.items.length} competencies
                  </p>
                </div>

                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-800 dark:text-slate-200 hover:border-emerald-500/50 transition-colors"
                    >
                      {getSkillIcon(item)}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Minimalist Credly Badges Bar */}
        {socials.credly && (
          <motion.div
            {...novaReveal}
            className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 px-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                  Credly Digital Badges
                </p>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  View verified cybersecurity, cloud &amp; networking badges on Credly
                </p>
              </div>
            </div>

            <a
              href={socials.credly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold text-white bg-[#059669] hover:bg-[#047857] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors shrink-0"
            >
              <span>Open Credly Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
};
