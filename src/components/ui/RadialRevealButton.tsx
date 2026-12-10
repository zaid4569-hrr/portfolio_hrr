import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, X, CheckCircle2, Layers, AlertTriangle } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { isPlaceholder } from './TodoBadge';

interface RadialRevealButtonProps {
  label?: string;
  demoUrl?: string;
  repoUrl?: string;
  projectTitle: string;
  projectSubtitle?: string;
  projectDescription: string;
  problem?: string;
  architecture?: string;
  highlights?: string[];
  tags?: string[];
  className?: string;
}

export const RadialRevealButton: React.FC<RadialRevealButtonProps> = ({
  label = 'Explore & Links',
  demoUrl,
  repoUrl,
  projectTitle,
  projectSubtitle,
  projectDescription,
  problem,
  architecture,
  highlights = [],
  tags = [],
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const hasDemo = !isPlaceholder(demoUrl);
  const hasRepo = !isPlaceholder(repoUrl);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsOpen(true)}
        className={`relative group overflow-hidden rounded-xl px-5 py-2.5 font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-[#090D16] border border-slate-200 dark:border-slate-700 hover:border-emerald-500/60 transition-all duration-300 active:scale-95 ${className}`}
      >
        {isHovered && (
          <span
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(160px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.22), rgba(139, 92, 246, 0.14), transparent 70%)`
            }}
          />
        )}

        <span className="relative z-10 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>{label}</span>
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`modal-title-${projectTitle}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
          >
            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-xl max-h-[85vh] overflow-y-auto p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                    Project Architecture &amp; Brief
                  </span>
                  <h3
                    id={`modal-title-${projectTitle}`}
                    className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1"
                  >
                    {projectTitle}
                  </h3>
                  {projectSubtitle && (
                    <p className="text-xs font-mono text-indigo-600 dark:text-violet-400 mt-0.5">
                      {projectSubtitle}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-5">
                {projectDescription}
              </p>

              <div className="space-y-3 mb-5">
                {problem && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#090D16] border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400 mb-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Problem Statement</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{problem}</p>
                  </div>
                )}

                {architecture && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#090D16] border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 mb-1">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Technical Architecture</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{architecture}</p>
                  </div>
                )}
              </div>

              {highlights.length > 0 && (
                <div className="mb-5">
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                    Key Highlights
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-slate-100 dark:bg-[#090D16] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                {hasDemo && (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-xl transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}

                {hasRepo && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-[#090D16] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl transition-all"
                  >
                    <SiGithub className="w-4 h-4" />
                    <span>GitHub Repo</span>
                  </a>
                )}

                {!hasDemo && !hasRepo && (
                  <div className="w-full py-2.5 px-4 text-xs text-center font-mono text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#090D16] border border-slate-200 dark:border-slate-800 rounded-xl">
                    Internal Lab Environment · Documentation Coming Soon
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
