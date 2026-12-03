import React, { useEffect, useRef, useState } from 'react';

/**
 * Cursor — Custom lime-glow cursor + trailing halo for desktop hover devices.
 * Automatically disabled on touch devices, mobile screens, and prefers-reduced-motion.
 */
const Cursor = () => {
  const dotRef = useRef(null);
  const trailRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isDesktop = window.innerWidth >= 1024;

    if (isReduced || !hasFinePointer || !isDesktop) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let trailX = -100;
    let trailY = -100;
    let isHoveringInteractive = false;
    let animId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${
          isHoveringInteractive ? 1.35 : 1
        })`;
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      isHoveringInteractive = Boolean(
        target &&
          target.closest &&
          target.closest('a, button, input, select, textarea, [role="button"]')
      );
    };

    const tick = () => {
      trailX += (mouseX - trailX) * 0.16;
      trailY += (mouseY - trailY) * 0.16;
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%) scale(${
          isHoveringInteractive ? 1.45 : 1
        })`;
      }
      animId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden">
      {/* Lime Glow Trail */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-[#A3E635]/55 bg-[#A3E635]/10 shadow-[0_0_24px_rgba(163,230,53,0.35)] transition-transform duration-150 ease-out will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      {/* Crisp Center Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#A3E635] shadow-[0_0_10px_rgba(163,230,53,0.9)] will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </div>
  );
};

export default Cursor;
