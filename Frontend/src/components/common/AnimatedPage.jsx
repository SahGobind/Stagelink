import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimatedPage — Wraps page content with a smooth fade+slide entrance animation.
 *
 * Usage:
 *   const MyPage = () => (
 *     <AnimatedPage>
 *       <h1>Hello</h1>
 *     </AnimatedPage>
 *   );
 */
const AnimatedPage = ({ children, className = '', ...rest }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedPage;
