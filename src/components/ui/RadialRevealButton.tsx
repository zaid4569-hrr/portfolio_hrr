import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, X, CheckCircle2, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { isPlaceholder } from './TodoBadge';

export interface RadialRevealButtonProps {
  label?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'outline';
  ariaLabel?: string;
  demoUrl?: string;
  repoUrl?: string;
  projectTitle?: string;
  projectSubtitle?: string;
  projectDescription?: string;
  problem?: string;
  architecture?: string;
  highlights?: string[];
  tags?: string[];
  className?: string;
}

export const RadialRevealButton: React.FC<RadialRevealButtonProps> = ({
  label = 'Architecture',
  icon,
  onClick,
  variant = 'outline',
  ariaLabel,
  demoUrl,
  repoUrl,
  projectTitle = 'Project Architecture',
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

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    setIsOpen(true);
  };

  const hasDemo = !isPlaceholder(demoUrl);
  const hasRepo = !isPlaceholder(repoUrl);

  const baseVariantClasses =
    variant === 'primary'
      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] hover:bg-[var(--accent-hover)]'
      : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-strong)] hover:border-[var(--accent)]';

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={ariaLabel || label}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
        className={`relative group overflow-hidden rounded-full px-5 py-2.5 text-xs md:text-sm font-medium border transition-all duration-300 active:scale-95 cursor-pointer ${baseVariantClasses} ${className}`}
      >
        {isHovered && (
          <span
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(150px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.14), transparent 72%)`
            }}
          />
        )}

        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {icon ?? <Layers className="w-3.5 h-3.5" />}
          <span>{label}</span>
          <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`modal-title-${projectTitle}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          >
            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-xl max-h-[85vh] overflow-y-auto p-6 rounded-2xl bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-hairline)] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-4 pb-4 border-b border-[var(--border-subtle)]">
                <div>
                  <span className="text-[11px] font-mono font-semibold text-[var(--text-subtle)] uppercase tracking-widest">
                    Project Architecture &amp; Brief
                  </span>
                  <h3
                    id={`modal-title-${projectTitle}`}
                    className="font-display text-2xl font-bold text-[var(--text-primary)] mt-1"
                  >
                    {projectTitle}
                  </h3>
                  {projectSubtitle && (
                    <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                      {projectSubtitle}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-card-hover)] transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {projectDescription && (
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5">
                  {projectDescription}
                </p>
              )}

              <div className="space-y-3 mb-5">
                {problem && (
                  <div className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-primary)] mb-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Problem Statement</span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">{problem}</p>
                  </div>
                )}

                {architecture && (
                  <div className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-primary)] mb-1">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Technical Architecture</span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">{architecture}</p>
                  </div>
                )}
              </div>

              {highlights.length > 0 && (
                <div className="mb-5">
                  <p className="text-xs font-mono text-[var(--text-subtle)] uppercase tracking-wider mb-2">
                    Key Highlights
                  </p>
                  <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                    {highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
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
                      className="px-2.5 py-1 text-[11px] font-mono rounded-full bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
                {hasDemo && (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-full transition-colors"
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
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-strong)] rounded-full transition-colors"
                  >
                    <SiGithub className="w-4 h-4" />
                    <span>GitHub Repo</span>
                  </a>
                )}

                {!hasDemo && !hasRepo && (
                  <div className="w-full py-2.5 px-4 text-xs text-center font-mono text-[var(--text-muted)] bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-full">
                    Internal Lab Environment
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
