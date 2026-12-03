import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

/**
 * Preloader — Short, non-blocking StageLink intro animation on initial load.
 */
const Preloader = () => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('stagelink_intro_seen');
  });

  useEffect(() => {
    if (shouldReduceMotion || !visible) {
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('stagelink_intro_seen', '1');
      } catch {
        // Ignore storage errors
      }
    }, 850);

    return () => clearTimeout(timer);
  }, [shouldReduceMotion, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#070A0E] pointer-events-none select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.86, rotateX: -20 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
            style={{ perspective: 800 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#A3E635] flex items-center justify-center text-neutral-950 font-black text-2xl shadow-[0_0_30px_rgba(163,230,53,0.45)]">
                S
              </div>
              <span className="text-3xl font-black tracking-tight text-white font-sans">
                StageLink
              </span>
            </div>
            <div className="w-40 h-1 rounded-full bg-neutral-800 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full bg-gradient-to-r from-[#84CC16] via-[#A3E635] to-[#BEF264]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
