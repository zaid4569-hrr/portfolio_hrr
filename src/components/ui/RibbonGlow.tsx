import React from 'react';

export const RibbonGlow: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Crisp Editorial Base */}
      <div className="absolute inset-0 bg-[#F8FAFC] dark:bg-[#090D16] transition-colors duration-300" />

      {/* Subtle Structural Hairline Grid */}
      <div
        className="absolute inset-0 opacity-[0.45] dark:opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(100,116,139,0.22) 1px, transparent 0)',
          backgroundSize: '36px 36px'
        }}
      />

      {/* Minimalist Top-Corner Ambient Accent */}
      <div className="absolute -top-40 right-0 w-[480px] h-[480px] rounded-full bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08] blur-[120px]" />
      <div className="absolute top-1/3 -left-40 w-[420px] h-[420px] rounded-full bg-indigo-500/[0.05] dark:bg-violet-500/[0.08] blur-[120px]" />
    </div>
  );
};
