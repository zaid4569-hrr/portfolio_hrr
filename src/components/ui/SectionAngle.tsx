import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../../utils/usePrefersReducedMotion';

export interface SectionAngleProps {
  children: React.ReactNode;
  /** Pose the panel arrives from (degrees / px) — default is a gentle forward tilt. */
  from?: {
    rx?: number;
    ry?: number;
    rz?: number;
    x?: number;
    y?: number;
    scale?: number;
  };
  /** Pose the panel drifts toward as it leaves the viewport. */
  to?: {
    rx?: number;
    ry?: number;
    y?: number;
    scale?: number;
  };
}

/**
 * Wraps a section in a "window" that swings in from its own 3D angle as it
 * scrolls into view, settles flat while being read, then peels away on exit.
 */
export const SectionAngle: React.FC<SectionAngleProps> = ({ children, from = {}, to = {} }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress: enterRaw } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.42'],
  });
  const { scrollYProgress: exitRaw } = useScroll({
    target: ref,
    offset: ['end 0.88', 'end 0.16'],
  });

  const enter = useSpring(enterRaw, { stiffness: 170, damping: 28, mass: 0.55, restDelta: 0.001 });
  const exit = useSpring(exitRaw, { stiffness: 170, damping: 28, mass: 0.55, restDelta: 0.001 });

  const enterRx = useTransform(enter, [0, 1], [from.rx ?? 18, 0]);
  const enterRy = useTransform(enter, [0, 1], [from.ry ?? 0, 0]);
  const enterRz = useTransform(enter, [0, 1], [from.rz ?? 0, 0]);
  const enterX = useTransform(enter, [0, 1], [from.x ?? 0, 0]);
  const enterY = useTransform(enter, [0, 1], [from.y ?? 84, 0]);
  const enterScale = useTransform(enter, [0, 1], [from.scale ?? 0.935, 1]);
  const enterOpacity = useTransform(enter, [0, 0.55, 1], [0.15, 0.9, 1]);

  const exitRx = useTransform(exit, [0, 1], [0, -(to.rx ?? 6)]);
  const exitRy = useTransform(exit, [0, 1], [0, -(to.ry ?? 0)]);
  const exitY = useTransform(exit, [0, 1], [0, -(to.y ?? 46)]);
  const exitScale = useTransform(exit, [0, 1], [1, to.scale ?? 0.955]);
  const exitOpacity = useTransform(exit, [0, 0.92], [1, 0.08]);

  if (reduced) {
    return (
      <div ref={ref} className="section-panel">
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative" style={{ perspective: '2200px' }}>
      <motion.div
        style={{
          rotateX: enterRx,
          rotateY: enterRy,
          rotateZ: enterRz,
          x: enterX,
          y: enterY,
          scale: enterScale,
          opacity: enterOpacity,
          transformOrigin: '50% 0%',
        }}
      >
        <motion.div
          style={{
            rotateX: exitRx,
            rotateY: exitRy,
            y: exitY,
            scale: exitScale,
            opacity: exitOpacity,
            transformOrigin: '50% 100%',
          }}
          className="section-panel"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SectionAngle;
