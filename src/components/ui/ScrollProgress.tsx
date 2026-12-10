import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#059669] via-[#4F46E5] to-[#10B981] dark:from-[#10B981] dark:via-[#8B5CF6] dark:to-[#10B981] origin-left z-50 pointer-events-none"
      aria-hidden="true"
    />
  );
};
