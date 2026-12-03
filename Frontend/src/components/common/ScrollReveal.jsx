import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * ScrollReveal — Wraps children and animates them into view when they enter the viewport.
 *
 * @param {'fadeUp'|'fadeDown'|'fadeLeft'|'fadeRight'|'scaleIn'|'fadeIn'} variant - Animation style
 * @param {number} delay - Additional delay in seconds
 * @param {number} duration - Animation duration in seconds
 * @param {string} className - Additional CSS classes
 * @param {boolean} once - Whether to only animate once (default: true)
 * @param {number} amount - Viewport percentage threshold (0-1) to trigger (default: 0.15)
 */

const variantMap = {
  fadeUp: {
    hidden: { opacity: 0, y: 34, scale: 0.97, rotateX: 6 },
    visible: { opacity: 1, y: 0, scale: 1, rotateX: 0 },
  },
  fadeDown: {
    hidden: { opacity: 0, y: -24, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -32, rotateY: 6 },
    visible: { opacity: 1, x: 0, rotateY: 0 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 32, rotateY: -6 },
    visible: { opacity: 1, x: 0, rotateY: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.9, rotateX: 4 },
    visible: { opacity: 1, scale: 1, rotateX: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

const ScrollReveal = ({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 0.55,
  className = '',
  once = true,
  amount = 0.15,
  as = 'div',
  ...rest
}) => {
  const shouldReduceMotion = useReducedMotion();

  const variants = variantMap[variant] || variantMap.fadeUp;

  if (shouldReduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion.create ? motion.create(as) : motion[as] || motion.div;

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

export default ScrollReveal;
