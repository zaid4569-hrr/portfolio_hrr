import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface CyberCanvasProps {
  className?: string;
  size?: number;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

/**
 * Lightweight 60fps 3D wireframe + orbital particle sphere on HTML5 Canvas.
 * Responds to pointer movement and respects prefers-reduced-motion.
 */
export const CyberCanvas: React.FC<CyberCanvasProps> = ({
  className = '',
  size = 340
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Generate Fibonacci sphere nodes
    const nodeCount = 56;
    const nodes: Point3D[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;
      nodes.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius
      });
    }

    let angleX = 0.3;
    let angleY = 0;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let animationId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetOffsetX = ny * 0.35;
      targetOffsetY = nx * 0.35;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      if (!shouldReduceMotion) {
        angleY += 0.0045;
        angleX += (0.25 + targetOffsetX - angleX) * 0.04;
      }

      const rotY = angleY + targetOffsetY * 0.3;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const radiusPx = size * 0.34;
      const cx = size / 2;
      const cy = size / 2;

      const projected = nodes.map((p) => {
        // Rotate Y
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        // Rotate X
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const perspective = 2.4 / (2.4 - z2);
        return {
          x: cx + x1 * radiusPx * perspective,
          y: cy + y2 * radiusPx * perspective,
          z: z2,
          scale: perspective
        };
      });

      // Draw connections between nearby nodes
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < radiusPx * 0.72) {
            const avgZ = (projected[i].z + projected[j].z) / 2;
            const alpha = Math.max(0.05, (avgZ + 1) * 0.18);
            ctx.strokeStyle =
              i % 2 === 0
                ? `rgba(145, 94, 255, ${alpha})`
                : `rgba(0, 212, 255, ${alpha * 0.85})`;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const alpha = Math.max(0.2, (pt.z + 1) * 0.45);
        ctx.fillStyle =
          i % 3 === 0
            ? `rgba(0, 212, 255, ${alpha})`
            : `rgba(145, 94, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8 * pt.scale, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!shouldReduceMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [size, shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
