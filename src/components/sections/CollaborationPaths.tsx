import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Cloud, Code2, Video, ArrowUpRight, CheckCircle2, Award, FolderGit2 } from 'lucide-react';
import { novaReveal } from '../../utils/motion';

interface RoleTrackDetail {
  id: string;
  tabLabel: string;
  headline: string;
  summary: string;
  tools: string[];
  projects: string[];
  certifications: string[];
  targetHref: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ROLE_TRACKS: RoleTrackDetail[] = [
  {
    id: 'cybersecurity',
    tabLabel: 'Cybersecurity / SOC',
    headline: 'Offensive Testing, Network Auditing & SOC Telemetry',
    summary:
      'Hands-on experience auditing multi-vendor router/switch configs, testing OWASP Top 10 & API vulnerabilities, and analyzing endpoint telemetry.',
    tools: ['OWASP Top 10', 'Burp Suite', 'Nmap', 'Wireshark', 'Metasploit', 'Splunk / Wazuh'],
    projects: ['NetGuard AI (SIH 2026 Compliance Auditor)', 'Network Security Lab (OSPF, ACLs, Wazuh)'],
    certifications: [
      'Ethical Hacking (98.67%) — ASD Academy',
      'WAPT & API Security — ASD Academy',
      'Cybersecurity Analyst Simulation — Tata Forage',
      'Dark Web Operations — CENTRI'
    ],
    targetHref: '#projects',
    icon: Shield
  },
  {
    id: 'cloud',
    tabLabel: 'Cloud Engineering',
    headline: 'Cloud Foundations, Linux Administration & DB Operations',
    summary:
      'Equipped with AWS & Google Cloud foundations, Linux system administration, and hands-on experience with cloud database restoration and read replicas.',
    tools: ['AWS Core Services', 'Google Cloud & AI', 'Linux Admin (96.88%)', 'Cloud DB Replicas', 'VMware / VirtualBox'],
    projects: ['NetGuard AI Cloud Deployment (Vercel)', 'Hardened Linux Lab Environments'],
    certifications: [
      'AWS Cloud Practitioner Essentials',
      'Google Cloud & AI Badges (Credly)',
      'Linux Administration (96.88%) — ASD Academy',
      'Networking (97.28%) — ASD Academy'
    ],
    targetHref: '#credentials',
    icon: Cloud
  },
  {
    id: 'web-uiux',
    tabLabel: 'Web & UI/UX Dev',
    headline: 'Full-Stack Engineering & High-Conversion Design Systems',
    summary:
      'Building fast, accessible, responsive web applications with React, TypeScript, Tailwind CSS, Python backends, Supabase, and interactive 3D/motion.',
    tools: ['React & TypeScript', 'Tailwind CSS', 'Framer Motion / Three.js', 'Python & REST APIs', 'Supabase', 'GitHub Actions'],
    projects: [
      'Space Simulation (2nd Place · HYPERTHON 2026)',
      'NetGuard AI Security Dashboard'
    ],
    certifications: [
      'DSA With Java — Tutedude',
      'Problem Solving in C — NPTEL IIT Kharagpur',
      'Python Programming — GeeksforGeeks'
    ],
    targetHref: '#projects',
    icon: Code2
  },
  {
    id: 'video-content',
    tabLabel: 'Video & Content',
    headline: 'Technical Storytelling, Pitch Reels & Campus Outreach',
    summary:
      'Creating concise hackathon pitch videos, promotional tech reels, and technical walkthroughs while leading campus developer engagement.',
    tools: ['Hackathon Pitch Editing', 'Tech Reels & Shorts', 'Tutorial Production', 'Public Speaking', 'Community Outreach'],
    projects: [
      'HYPERTHON 2026 & SIH 2026 Pitch Presentations',
      'Cybersage999 YouTube Technical Content'
    ],
    certifications: [
      'Campus Mantri (Student Ambassador) — GeeksforGeeks',
      'Codeventure Adhyaaya\'26 — GCOEN Nagpur'
    ],
    targetHref: '#experience',
    icon: Video
  }
];

export const CollaborationPaths: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('cybersecurity');
  const activeTrack = ROLE_TRACKS.find((t) => t.id === activeId) || ROLE_TRACKS[0];
  const ActiveIcon = activeTrack.icon;

  return (
    <section className="py-16 sm:py-20 relative border-b border-slate-800/80 bg-[#07090F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          {...novaReveal}
          className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-400">
              RECRUITER ROLE SWITCHER
            </p>
            <h2 className="mt-2 eits-h2 text-white uppercase">
              Why Hire Harshal<span className="text-cyan-400">?</span>
            </h2>
          </div>

          {/* Interactive Role Switcher Tabs */}
          <div className="flex flex-wrap gap-2">
            {ROLE_TRACKS.map((track) => {
              const Icon = track.icon;
              const isActive = track.id === activeId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveId(track.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold shadow-lg shadow-cyan-500/20'
                      : 'bg-[#0B0F19] text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{track.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Dynamic Role Highlight Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTrack.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl bg-[#0B0F19] border border-slate-800 p-6 sm:p-9 shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Summary & Stack */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400">
                    <ActiveIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400">
                      {activeTrack.tabLabel}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                      {activeTrack.headline}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activeTrack.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeTrack.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 text-xs font-mono rounded-lg bg-[#07090F] text-cyan-300 border border-slate-800"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Matching Projects & Certifications */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:border-l border-slate-800 lg:pl-8">
                <div>
                  <p className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    <FolderGit2 className="w-4 h-4 text-cyan-400" />
                    <span>Matching Work</span>
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                    {activeTrack.projects.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    <Award className="w-4 h-4 text-indigo-400" />
                    <span>Verified Proof</span>
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                    {activeTrack.certifications.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sm:col-span-2 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400">
                    Ready to contribute from Day 1
                  </span>
                  <a
                    href={activeTrack.targetHref}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-cyan-400 hover:text-white transition-colors"
                  >
                    <span>Jump to Evidence</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
