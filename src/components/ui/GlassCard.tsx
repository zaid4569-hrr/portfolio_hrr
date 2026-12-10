import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hoverGlow = true,
  onClick
}) => {
  return (
    <motion.div
      whileHover={hoverGlow ? { y: -4 } : undefined}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={onClick}
      className={`relative rounded-2xl bg-[#121526]/80 backdrop-blur-xl border border-white/10 border-t border-t-white/15 hover:border-violet-500/40 hover:shadow-[0_0_30px_-10px_rgba(139,92,246,0.3)] shadow-xl overflow-hidden group transition-all duration-300 ${className}`}
    >
      {/* Subtle Dot Texture */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(156,163,175,0.22) 1px, transparent 0)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Top Hairline Gradient Accent */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B5CF6]/55 to-transparent group-hover:via-[#14B8A6] transition-all duration-500" />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};
