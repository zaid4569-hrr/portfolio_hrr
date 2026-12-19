import React from 'react';

export const RibbonGlow: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Deep Obsidian Midnight Base */}
      <div className="absolute inset-0 bg-[#07090F]" />

      {/* Subtle Structural Engineering Grid */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.22) 1px, transparent 0)',
          backgroundSize: '36px 36px'
        }}
      />

      {/* Ambient Cyan & Indigo Rim Glows */}
      <div className="absolute -top-44 right-0 w-[560px] h-[560px] rounded-full bg-cyan-500/[0.09] blur-[140px]" />
      <div className="absolute top-1/3 -left-44 w-[480px] h-[480px] rounded-full bg-indigo-500/[0.09] blur-[140px]" />
    </div>
  );
};
