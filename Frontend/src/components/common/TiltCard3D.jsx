import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * TiltCard3D Ã¢â‚¬â€ Interactive 3D perspective tilt card with cursor-tracking spotlight glare.
 */
/**
 * TiltCard3D — Interactive 3D perspective tilt card with cursor-tracking spotlight glare,
 * optional floating idle animation, and lime glow border.
 */
const TiltCard3D = ({ children, className = '', maxTilt = 9, idleFloat = false }) => {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 260, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, x)));
    mouseY.set(Math.max(0, Math.min(1, y)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.02 }}
        animate={idleFloat ? { y: [0, -5, 0] } : undefined}
        transition={
          idleFloat
            ? {
                y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 0.25, ease: 'easeOut' },
              }
            : { scale: { duration: 0.25, ease: 'easeOut' } }
        }
        className={`relative h-full will-change-transform ${className}`}
      >
        {/* Subtle Lime Glow Border Overlay on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[1px] rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(163, 230, 53, 0.45), rgba(163, 230, 53, 0.05) 50%, rgba(163, 230, 53, 0.35))',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            padding: '1px',
          }}
        />
        {/* Dynamic cursor-tracking 3D specular highlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(circle 240px at ${x} ${y}, rgba(163, 230, 53, 0.16), transparent 70%)`
            ),
          }}
        />
        {children}
      </motion.div>
    </div>
  );
};

export default TiltCard3D;
