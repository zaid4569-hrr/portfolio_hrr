import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { ProjectItem } from '../../types';

interface LaptopShowcaseMockupProps {
  project: ProjectItem;
  variant: 'angled' | 'straight';
  index: number;
}

const ScreenPreviewOverlay: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.id === 'netguard-ai') {
    return (
      <div className="relative z-10 flex flex-col justify-between h-full p-3 sm:p-4 text-white font-mono">
        <div className="flex items-center justify-between border-b border-white/15 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/70" />
            <span className="w-2 h-2 rounded-full bg-white/40" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="ml-2 text-[9px] sm:text-[10px] tracking-wider uppercase text-white/80 truncate">
              NetGuard AI · Compliance Audit
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-white text-black text-[9px] sm:text-[10px] font-bold">
            94 / 100
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2">
          <div className="rounded bg-black/65 border border-white/15 p-2">
            <p className="text-[8px] uppercase text-white/50">Cisco IOS</p>
            <p className="text-[10px] sm:text-xs font-bold mt-0.5">18 / 19 PASS</p>
          </div>
          <div className="rounded bg-black/65 border border-white/15 p-2">
            <p className="text-[8px] uppercase text-white/50">Juniper JunOS</p>
            <p className="text-[10px] sm:text-xs font-bold mt-0.5">14 / 15 PASS</p>
          </div>
          <div className="rounded bg-black/65 border border-white/15 p-2">
            <p className="text-[8px] uppercase text-white/50">Linux UFW</p>
            <p className="text-[10px] sm:text-xs font-bold mt-0.5">12 / 12 PASS</p>
          </div>
        </div>

        <div className="rounded bg-black/75 border border-white/20 p-2 sm:p-2.5 text-[9px] sm:text-[10px] space-y-1">
          <div className="flex items-center justify-between text-white/90">
            <span className="font-bold">[ACL-GAP] Gi0/1 INBOUND</span>
            <span className="text-white/60">SIH 2026</span>
          </div>
          <p className="text-white/65 truncate">
            permit ip any any -&gt; restrict subnet 10.24.0.0/16
          </p>
        </div>
      </div>
    );
  }

  if (project.id === 'space-mission-game') {
    return (
      <div className="relative z-10 flex flex-col justify-between h-full p-3 sm:p-4 text-white font-mono">
        <div className="flex items-center justify-between border-b border-white/15 pb-2">
          <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-white/85 truncate">
            NASA Orbital Telemetry · Three.js
          </span>
          <span className="px-2 py-0.5 rounded-full border border-white/30 bg-black/60 text-[9px] uppercase">
            2nd Place · HYPERTHON
          </span>
        </div>

        <div className="relative flex-1 flex items-center justify-center overflow-hidden my-1">
          <svg
            viewBox="0 0 240 120"
            className="w-full h-full max-h-[140px] opacity-85"
            aria-hidden="true"
          >
            <ellipse
              cx="120"
              cy="60"
              rx="96"
              ry="38"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeDasharray="3 3"
            />
            <ellipse
              cx="120"
              cy="60"
              rx="62"
              ry="24"
              fill="none"
              stroke="rgba(255,255,255,0.38)"
            />
            <circle cx="120" cy="60" r="10" fill="#e8e6e0" />
            <circle cx="182" cy="60" r="4.5" fill="#ffffff" />
            <circle cx="52" cy="36" r="3.5" fill="#9ca3af" />
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-2 rounded bg-black/70 border border-white/15 p-2 text-[9px] sm:text-[10px]">
          <div>
            <span className="text-white/50 block text-[8px]">APOAPSIS</span>
            <span>428.4 km</span>
          </div>
          <div>
            <span className="text-white/50 block text-[8px]">VELOCITY</span>
            <span>7.66 km/s</span>
          </div>
          <div>
            <span className="text-white/50 block text-[8px]">TEAM</span>
            <span>AstraNova</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'network-security-lab') {
    return (
      <div className="relative z-10 flex flex-col justify-between h-full p-3 sm:p-4 text-white font-mono">
        <div className="flex items-center justify-between border-b border-white/15 pb-2">
          <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-white/85 truncate">
            Wazuh SIEM &amp; OSPF Area 0 Lab
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/15 border border-white/25 text-[9px]">
            eth0 · LIVE
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 my-2 text-[9px] sm:text-[10px]">
          <span className="px-2 py-1 rounded border border-white/25 bg-black/70">
            Core-R1
          </span>
          <span className="flex-1 h-px bg-white/30" />
          <span className="px-2 py-1 rounded border border-white/25 bg-black/70">
            OSPF A0
          </span>
          <span className="flex-1 h-px bg-white/30" />
          <span className="px-2 py-1 rounded border border-white/25 bg-black/70">
            Wazuh SIEM
          </span>
        </div>

        <div className="rounded bg-black/80 border border-white/20 p-2 sm:p-2.5 text-[9px] sm:text-[10px] space-y-1 text-white/80">
          <p className="truncate">[ACL-DROP] 10.0.14.22 -&gt; 192.168.1.5:22</p>
          <p className="truncate text-white/60">
            [WIRESHARK] VLAN 10-&gt;20 SYN scan mitigated via Extended ACL
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 flex flex-col justify-between h-full p-4 text-white font-mono">
      <span className="text-[10px] uppercase tracking-widest text-white/60">
        {project.category}
      </span>
      <p className="text-lg font-bold tracking-tight">{project.title}</p>
    </div>
  );
};

export const LaptopShowcaseMockup: React.FC<LaptopShowcaseMockupProps> = ({
  project,
  variant,
  index
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const isAngled = variant === 'angled';

  return (
    <div
      ref={containerRef}
      data-testid={`project-laptop-${project.id}`}
      data-variant={variant}
      data-index={index}
      className="relative w-full py-6 sm:py-8 px-3 sm:px-6 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.08),transparent_68%)]"
      />

      <div
        className={`relative mx-auto w-full max-w-[560px] transition-transform duration-700 ease-out ${
          isAngled
            ? 'lg:[transform:perspective(1200px)_rotateY(7deg)_rotateX(2deg)] lg:group-hover:[transform:perspective(1200px)_rotateY(2deg)_rotateX(0deg)]'
            : 'lg:group-hover:scale-[1.015]'
        }`}
      >
        {/* Laptop Lid / Bezel */}
        <div className="relative rounded-t-xl border border-white/20 bg-[#0b0b0e] p-2 sm:p-3 shadow-[0_24px_55px_rgba(0,0,0,0.65)]">
          {/* Webcam / Notch */}
          <div className="flex items-center justify-center mb-1.5 sm:mb-2">
            {isAngled ? (
              <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
            ) : (
              <div className="h-2 w-12 rounded-full bg-black border border-white/15 flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-white/40" />
              </div>
            )}
          </div>

          {/* 16:10 Screen */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-[#060608] border border-white/10">
            {project.image && (
              <motion.img
                src={project.image}
                alt={project.title}
                decoding="async"
                style={{ y: prefersReducedMotion ? 0 : parallaxY }}
                className="absolute inset-0 w-full h-[116%] -top-[8%] object-cover grayscale contrast-125 opacity-30 transition-opacity duration-500 group-hover:opacity-40"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/70"
            />
            <ScreenPreviewOverlay project={project} />
          </div>
        </div>

        {/* Laptop Base / Keyboard Deck */}
        {isAngled ? (
          <div className="relative mx-auto w-[98%] h-3.5 sm:h-4 rounded-b-xl bg-gradient-to-b from-[#303036] via-[#1c1c20] to-[#0d0d10] border-x border-b border-white/20 shadow-[0_14px_30px_rgba(0,0,0,0.6)] flex items-center justify-center">
            <span className="w-14 h-1 rounded-full bg-black/55 border border-white/10" />
          </div>
        ) : (
          <div className="relative -mx-[2%] w-[104%] h-3 sm:h-3.5 rounded-b-xl bg-gradient-to-b from-[#3f3f46] via-[#27272a] to-[#09090b] border-x border-b border-white/25 shadow-[0_16px_32px_rgba(0,0,0,0.65)] flex items-start justify-center">
            <span className="w-16 h-1 rounded-b-md bg-black/65 border-x border-b border-white/15" />
          </div>
        )}
      </div>
    </div>
  );
};
